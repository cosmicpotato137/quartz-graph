// GLSL ES 3.00 shaders for every render pass. Attribute locations match the record layouts in
// scene.ts; output colours are premultiplied by alpha.

// Every pass maps scene coordinates (CSS pixels) to clip space through a view transform. The scene
// leaves it as identity; it's kept so a later effect can offset or scale a pass.
const VIEW = `
uniform vec3 u_view;   // zoom k, translate x, translate y (CSS pixels)
uniform vec2 u_size;   // canvas size in CSS pixels
vec4 toClip(vec2 world) {
  vec2 screen = world * u_view.x + u_view.yz;
  vec2 clip = screen / u_size * 2.0 - 1.0;
  return vec4(clip.x, -clip.y, 0.0, 1.0);
}`;

// Contributions fade to nothing over the last stretch before this many smoothing distances, where
// exp(-d/k) is already below 0.1%.
export const FIELD_CUTOFF = 7.0;

// Membrane, pass 1: every node is a disc and every link a flared capsule in a 2D signed distance
// field. They are merged with the exponential smooth-minimum
//   smin(d1..dn) = -k * ln( sum_i exp(-d_i / k) ),
// which is a sum, so each shape draws a padded quad that adds exp(-d/k) (and its colour weighted by
// it) into a half-float texture. Cost scales with the area shapes cover, not pixels x shapes.
export const FIELD_VS = `#version 300 es
precision highp float;
layout(location = 0) in vec2 a_corner;
layout(location = 1) in float a_type;
layout(location = 2) in vec4 a_seg;
layout(location = 3) in vec2 a_radii;
layout(location = 4) in vec3 a_c0;
layout(location = 5) in vec3 a_c1;
layout(location = 6) in vec3 a_tone;
layout(location = 7) in vec2 a_vis;
${VIEW}
uniform float u_pad;   // margin around each shape
out vec2 v_world;
flat out float v_type;
flat out vec4 v_seg;
flat out vec2 v_radii;
flat out vec3 v_c0;
flat out vec3 v_c1;
flat out vec3 v_tone;
flat out vec2 v_vis;
void main() {
  vec2 a = a_seg.xy;
  vec2 b = a_seg.zw;
  float extent = max(a_radii.x, a_radii.y) + u_pad;
  vec2 dir = b - a;
  float len = length(dir);
  dir = len > 1e-4 ? dir / len : vec2(1.0, 0.0);
  vec2 nrm = vec2(-dir.y, dir.x);
  // A box around the segment (or around the disc when a == b), padded on every side.
  vec2 world = (a + b) * 0.5 + dir * a_corner.x * (len * 0.5 + extent) + nrm * a_corner.y * extent;
  gl_Position = toClip(world);
  v_world = world;
  v_type = a_type;
  v_seg = a_seg;
  v_radii = a_radii;
  v_c0 = a_c0;
  v_c1 = a_c1;
  v_tone = a_tone;
  v_vis = a_vis;
}`;

export const FIELD_FS = `#version 300 es
precision highp float;
in vec2 v_world;
flat in float v_type;
flat in vec4 v_seg;
flat in vec2 v_radii;
flat in vec3 v_c0;
flat in vec3 v_c1;
flat in vec3 v_tone;
flat in vec2 v_vis;
uniform float u_blend;  // smoothing distance k, CSS pixels
uniform float u_edge;   // link half-width at its thinnest, CSS pixels
out vec4 outColor;
void main() {
  vec2 p = v_world;
  float d;
  vec3 col;
  float vis = v_vis.x;
  if (v_type < 0.5) {
    d = length(p - v_seg.xy) - v_radii.x;
    col = v_c0;
  } else {
    vec2 pa = p - v_seg.xy;
    vec2 ba = v_seg.zw - v_seg.xy;
    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);
    // Flared at both ends, pinched to the link width in the middle, like a stretched membrane.
    float flare = pow(abs(2.0 * h - 1.0), 3.0);
    float r = u_edge + (max(mix(v_radii.x, v_radii.y, h), u_edge) - u_edge) * flare;
    d = length(pa - ba * h) - r;
    // Node colour at each end, so links grow out of their nodes, easing into the link tone.
    col = mix(mix(v_c0, v_c1, smoothstep(0.0, 1.0, h)), v_tone, 0.65 * (1.0 - flare));
    vis = mix(v_vis.x, v_vis.y, h);
  }
  float x = d / u_blend;
  if (x > ${FIELD_CUTOFF.toFixed(1)}) discard;
  // Clamping the interior keeps the half-float sum from overflowing; deep inside is solid anyway.
  // Scaling the weight by visibility pulls the surface in smoothly as a node shrinks away.
  float w = vis * exp(-max(x, -4.0)) * (1.0 - smoothstep(${(FIELD_CUTOFF - 2).toFixed(1)}, ${FIELD_CUTOFF.toFixed(1)}, x));
  outColor = vec4(col * w, w);
}`;

// A single triangle that covers the whole viewport.
export const FULLSCREEN_VS = `#version 300 es
precision highp float;
const vec2 verts[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));
void main() {
  gl_Position = vec4(verts[gl_VertexID], 0.0, 1.0);
}`;

// Membrane, pass 2: turn the summed field back into a distance, then antialias and shade the edge.
export const COMPOSITE_FS = `#version 300 es
precision highp float;
uniform sampler2D u_field;
uniform float u_blend;       // CSS pixels
uniform float u_pxPerWorld;  // device pixels per scene unit
uniform float u_glow;
out vec4 outColor;
void main() {
  vec4 acc = texelFetch(u_field, ivec2(gl_FragCoord.xy), 0);
  if (acc.a < 1e-6) {
    outColor = vec4(0.0);
    return;
  }
  float d = -u_blend * log(acc.a);
  vec3 col = acc.rgb / acc.a;
  float fill = clamp(0.5 - d * u_pxPerWorld, 0.0, 1.0);
  // A slightly darker rim gives the membrane some body; the core keeps the node's own colour.
  float depth = clamp(-d / (1.5 * u_blend), 0.0, 1.0);
  col *= mix(0.86, 1.0, sqrt(depth));
  // Soft halo just outside the surface, fading with distance.
  float halo = u_glow * exp(-max(d, 0.0) / u_blend) * (1.0 - fill);
  float alpha = fill + halo;
  outColor = vec4(clamp(col, 0.0, 1.0) * alpha, alpha);
}`;

// Plain links: a quad per segment, with antialiased edges and a constant on-screen width.
export const LINE_VS = `#version 300 es
precision highp float;
layout(location = 0) in vec2 a_corner;
layout(location = 1) in vec4 a_seg;
layout(location = 2) in vec4 a_color;
${VIEW}
uniform float u_halfWidth;  // CSS pixels
uniform float u_aa;         // CSS pixels per device pixel
out float v_across;
flat out float v_halfWidth;
flat out vec4 v_color;
void main() {
  // Lines thinner than a device pixel are drawn a pixel wide and fainter instead.
  float hw = max(u_halfWidth, 0.5 * u_aa);
  float extent = hw + u_aa;
  vec2 a = a_seg.xy;
  vec2 b = a_seg.zw;
  vec2 dir = b - a;
  float len = length(dir);
  dir = len > 1e-6 ? dir / len : vec2(1.0, 0.0);
  vec2 nrm = vec2(-dir.y, dir.x);
  vec2 world = mix(a, b, a_corner.x * 0.5 + 0.5) + nrm * a_corner.y * extent;
  gl_Position = toClip(world);
  v_across = a_corner.y * extent;
  v_halfWidth = hw;
  v_color = vec4(a_color.rgb, a_color.a * u_halfWidth / hw);
}`;

export const LINE_FS = `#version 300 es
precision highp float;
in float v_across;
flat in float v_halfWidth;
flat in vec4 v_color;
uniform float u_aa;
out vec4 outColor;
void main() {
  float coverage = clamp((v_halfWidth - abs(v_across)) / u_aa + 0.5, 0.0, 1.0);
  float a = v_color.a * coverage;
  outColor = vec4(v_color.rgb * a, a);
}`;

// Arrowheads: Obsidian's dart, (0,0) (-4,-2) (-3,0) (-4,2), as two triangles per instance.
export const ARROW_VS = `#version 300 es
precision highp float;
layout(location = 0) in vec2 a_local;
layout(location = 1) in vec4 a_tipDir;
layout(location = 2) in float a_size;
layout(location = 3) in vec4 a_color;
${VIEW}
flat out vec4 v_color;
void main() {
  vec2 dir = a_tipDir.zw;
  vec2 perp = vec2(-dir.y, dir.x);
  gl_Position = toClip(a_tipDir.xy + a_size * (a_local.x * dir + a_local.y * perp));
  v_color = a_color;
}`;

export const ARROW_FS = `#version 300 es
precision highp float;
flat in vec4 v_color;
out vec4 outColor;
void main() {
  outColor = vec4(v_color.rgb * v_color.a, v_color.a);
}`;

// Nodes: an SDF disc or diamond with an optional stroke, antialiased in the shader.
export const NODE_VS = `#version 300 es
precision highp float;
layout(location = 0) in vec2 a_corner;
layout(location = 1) in vec4 a_shape;   // centre x, centre y, radius, kind
layout(location = 2) in vec3 a_fill;
layout(location = 3) in vec3 a_stroke;
layout(location = 4) in vec2 a_style;   // stroke width, alpha
${VIEW}
uniform float u_aa;
out vec2 v_local;
flat out vec2 v_shape;  // radius, kind
flat out vec3 v_fill;
flat out vec3 v_stroke;
flat out vec2 v_style;
void main() {
  float extent = a_shape.z + 0.5 * a_style.x + 2.0 * u_aa;
  v_local = a_corner * extent;
  gl_Position = toClip(a_shape.xy + v_local);
  v_shape = a_shape.zw;
  v_fill = a_fill;
  v_stroke = a_stroke;
  v_style = a_style;
}`;

export const NODE_FS = `#version 300 es
precision highp float;
in vec2 v_local;
flat in vec2 v_shape;
flat in vec3 v_fill;
flat in vec3 v_stroke;
flat in vec2 v_style;
uniform float u_aa;
out vec4 outColor;
void main() {
  vec2 p = v_local;
  float r = v_shape.x;
  float d = v_shape.y < 0.5
    ? length(p) - r
    : (abs(p.x) + abs(p.y) - r) * 0.70710678;
  float hw = 0.5 * v_style.x;
  float outer = clamp(0.5 - (d - hw) / u_aa, 0.0, 1.0);
  float inner = clamp(0.5 - (d + hw) / u_aa, 0.0, 1.0);
  if (outer <= 0.0) discard;
  vec3 col = v_fill * inner + v_stroke * (outer - inner);
  outColor = vec4(col, outer) * v_style.y;
}`;

// Labels: textured quads from the text atlas, tinted with the theme colour.
export const LABEL_VS = `#version 300 es
precision highp float;
layout(location = 0) in vec2 a_corner;  // 0..1
layout(location = 1) in vec4 a_rect;    // top-left x, y, width, height (CSS pixels)
layout(location = 2) in vec4 a_uv;      // u0, v0, u1, v1
layout(location = 3) in float a_alpha;
${VIEW}
out vec2 v_uv;
flat out float v_alpha;
void main() {
  gl_Position = toClip(a_rect.xy + a_corner * a_rect.zw);
  v_uv = mix(a_uv.xy, a_uv.zw, a_corner);
  v_alpha = a_alpha;
}`;

export const LABEL_FS = `#version 300 es
precision highp float;
in vec2 v_uv;
flat in float v_alpha;
uniform sampler2D u_atlas;
uniform vec3 u_color;
out vec4 outColor;
void main() {
  float a = texture(u_atlas, v_uv).a * v_alpha;
  outColor = vec4(u_color * a, a);
}`;
