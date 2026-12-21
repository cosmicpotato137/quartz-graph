// Stage 2: draw a Scene into one WebGL2 canvas. Passes, back to front:
//   membrane (field accumulation, then composite) or plain lines, arrows, nodes, labels.

import {
  ARROW_FS,
  ARROW_VS,
  COMPOSITE_FS,
  FIELD_CUTOFF,
  FIELD_FS,
  FIELD_VS,
  FULLSCREEN_VS,
  LABEL_FS,
  LABEL_VS,
  LINE_FS,
  LINE_VS,
  NODE_FS,
  NODE_VS,
} from "./shaders";
import {
  ARROW_STRIDE,
  FIELD_STRIDE,
  LABEL_STRIDE,
  LINE_STRIDE,
  NODE_STRIDE,
  type InstanceBuffer,
  type Scene,
} from "./scene";

export interface Renderer {
  canvas: HTMLCanvasElement;
  /** False when the browser cannot render to half-float textures, which the membrane needs. */
  readonly organicSupported: boolean;
  /** Largest texture side the GPU allows, capped at 4096. */
  readonly maxTextureSize: number;
  /** Called after a lost WebGL context comes back, so the caller can draw again. */
  onRestored: (() => void) | null;
  setLabelAtlas(source: TexImageSource): void;
  render(scene: Scene): void;
  destroy(): void;
}

/** [attribute location, float count, float offset] */
type Attr = [number, number, number];

interface Pass {
  program: WebGLProgram;
  vao: WebGLVertexArrayObject;
  instances: WebGLBuffer;
  u: Record<string, WebGLUniformLocation | null>;
}

interface Resources {
  buffers: WebGLBuffer[];
  field: Pass | null;
  fieldTarget: { fbo: WebGLFramebuffer; texture: WebGLTexture } | null;
  composite: { program: WebGLProgram; vao: WebGLVertexArrayObject; u: Pass["u"] } | null;
  line: Pass;
  arrow: Pass;
  node: Pass;
  label: Pass;
  atlas: WebGLTexture;
}

const VIEW_UNIFORMS = ["u_view", "u_size"];

function compile(gl: WebGL2RenderingContext, vsSource: string, fsSource: string): WebGLProgram {
  const program = gl.createProgram();
  if (!program) throw new Error("could not create a WebGL program");
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vsSource],
    [gl.FRAGMENT_SHADER, fsSource],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) throw new Error("could not create a WebGL shader");
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS) && !gl.isContextLost()) {
      throw new Error("shader failed to compile: " + gl.getShaderInfoLog(shader));
    }
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS) && !gl.isContextLost()) {
    throw new Error("shader failed to link: " + gl.getProgramInfoLog(program));
  }
  return program;
}

function uniforms(gl: WebGL2RenderingContext, program: WebGLProgram, names: string[]) {
  const out: Pass["u"] = {};
  for (const name of names) out[name] = gl.getUniformLocation(program, name);
  return out;
}

function setupResources(
  gl: WebGL2RenderingContext,
  pixelWidth: number,
  pixelHeight: number,
): Resources {
  const buffers: WebGLBuffer[] = [];
  function staticBuffer(data: number[]) {
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW);
    buffers.push(buf);
    return buf;
  }
  // Triangle strips: corners from -1 to 1, and from 0 to 1.
  const centredQuad = staticBuffer([-1, -1, 1, -1, -1, 1, 1, 1]);
  const unitQuad = staticBuffer([0, 0, 1, 0, 0, 1, 1, 1]);
  const dart = staticBuffer([0, 0, -4, -2, -3, 0, 0, 0, -3, 0, -4, 2]);

  function pass(
    vs: string,
    fs: string,
    shape: WebGLBuffer,
    stride: number,
    attrs: Attr[],
    names: string[],
  ): Pass {
    const program = compile(gl, vs, fs);
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, shape);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const instances = gl.createBuffer();
    buffers.push(instances);
    gl.bindBuffer(gl.ARRAY_BUFFER, instances);
    for (const [loc, size, offset] of attrs) {
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, size, gl.FLOAT, false, stride * 4, offset * 4);
      gl.vertexAttribDivisor(loc, 1);
    }
    gl.bindVertexArray(null);
    return { program, vao, instances, u: uniforms(gl, program, [...VIEW_UNIFORMS, ...names]) };
  }

  const line = pass(
    LINE_VS,
    LINE_FS,
    centredQuad,
    LINE_STRIDE,
    [
      [1, 4, 0],
      [2, 4, 4],
    ],
    ["u_halfWidth", "u_aa"],
  );
  const arrow = pass(
    ARROW_VS,
    ARROW_FS,
    dart,
    ARROW_STRIDE,
    [
      [1, 4, 0],
      [2, 1, 4],
      [3, 4, 5],
    ],
    [],
  );
  const node = pass(
    NODE_VS,
    NODE_FS,
    centredQuad,
    NODE_STRIDE,
    [
      [1, 4, 0],
      [2, 3, 4],
      [3, 3, 7],
      [4, 2, 10],
    ],
    ["u_aa"],
  );
  const label = pass(
    LABEL_VS,
    LABEL_FS,
    unitQuad,
    LABEL_STRIDE,
    [
      [1, 4, 0],
      [2, 4, 4],
      [3, 1, 8],
    ],
    ["u_atlas", "u_color"],
  );

  const atlas = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, atlas);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);

  // The membrane needs a half-float render target. Without one, links fall back to lines.
  let field: Pass | null = null;
  let fieldTarget: Resources["fieldTarget"] = null;
  let composite: Resources["composite"] = null;
  if (gl.getExtension("EXT_color_buffer_float")) {
    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA16F, pixelWidth, pixelHeight);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    const fbo = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
    const complete = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    if (complete) {
      fieldTarget = { fbo, texture };
      field = pass(
        FIELD_VS,
        FIELD_FS,
        centredQuad,
        FIELD_STRIDE,
        [
          [1, 1, 0],
          [2, 4, 1],
          [3, 2, 5],
          [4, 3, 7],
          [5, 3, 10],
          [6, 3, 13],
          [7, 2, 16],
        ],
        ["u_pad", "u_blend", "u_edge"],
      );
      const program = compile(gl, FULLSCREEN_VS, COMPOSITE_FS);
      composite = {
        program,
        vao: gl.createVertexArray(),
        u: uniforms(gl, program, ["u_field", "u_blend", "u_pxPerWorld", "u_glow"]),
      };
    } else {
      gl.deleteFramebuffer(fbo);
      gl.deleteTexture(texture);
    }
  }

  return { buffers, field, fieldTarget, composite, line, arrow, node, label, atlas };
}

function deleteResources(gl: WebGL2RenderingContext, r: Resources) {
  for (const b of r.buffers) gl.deleteBuffer(b);
  for (const p of [r.field, r.line, r.arrow, r.node, r.label]) {
    if (!p) continue;
    gl.deleteProgram(p.program);
    gl.deleteVertexArray(p.vao);
  }
  if (r.composite) {
    gl.deleteProgram(r.composite.program);
    gl.deleteVertexArray(r.composite.vao);
  }
  if (r.fieldTarget) {
    gl.deleteFramebuffer(r.fieldTarget.fbo);
    gl.deleteTexture(r.fieldTarget.texture);
  }
  gl.deleteTexture(r.atlas);
}

/**
 * Sizes `canvas` to `width` x `height` CSS pixels at `dpr` and sets up every pass. Returns null when
 * the browser has no WebGL2.
 */
export function createRenderer(
  canvas: HTMLCanvasElement,
  width: number,
  height: number,
  dpr: number,
): Renderer | null {
  const pixelWidth = Math.max(1, Math.round(width * dpr));
  const pixelHeight = Math.max(1, Math.round(height * dpr));
  canvas.width = pixelWidth;
  canvas.height = pixelHeight;
  canvas.style.width = width + "px";
  canvas.style.height = height + "px";

  const context = canvas.getContext("webgl2", {
    alpha: true,
    premultipliedAlpha: true,
    antialias: true,
    depth: false,
    stencil: false,
  });
  if (!context) return null;
  const gl: WebGL2RenderingContext = context;

  let res: Resources | null = setupResources(gl, pixelWidth, pixelHeight);
  let atlasSource: TexImageSource | null = null;
  let destroyed = false;

  function uploadAtlas() {
    if (!res || !atlasSource) return;
    gl.bindTexture(gl.TEXTURE_2D, res.atlas);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlasSource);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  }

  function onLost(e: Event) {
    // Without preventDefault the browser never restores the context.
    e.preventDefault();
    res = null;
  }
  function onRestored() {
    if (destroyed) return;
    try {
      res = setupResources(gl, pixelWidth, pixelHeight);
      uploadAtlas();
      renderer.onRestored?.();
    } catch (err) {
      console.error("[Graph] Could not restore WebGL:", err);
    }
  }
  canvas.addEventListener("webglcontextlost", onLost);
  canvas.addEventListener("webglcontextrestored", onRestored);

  function upload(p: Pass, buf: InstanceBuffer) {
    gl.bindBuffer(gl.ARRAY_BUFFER, p.instances);
    gl.bufferData(gl.ARRAY_BUFFER, buf.view(), gl.DYNAMIC_DRAW);
  }

  function useView(p: { program: WebGLProgram; u: Pass["u"] }, scene: Scene) {
    gl.useProgram(p.program);
    gl.uniform3f(p.u["u_view"] ?? null, scene.view.k, scene.view.x, scene.view.y);
    gl.uniform2f(p.u["u_size"] ?? null, width, height);
  }

  const renderer: Renderer = {
    canvas,
    get organicSupported() {
      return !!res?.field;
    },
    maxTextureSize: Math.min(4096, gl.getParameter(gl.MAX_TEXTURE_SIZE) as number),
    onRestored: null,
    setLabelAtlas(source) {
      atlasSource = source;
      uploadAtlas();
    },
    render(scene) {
      if (destroyed || !res || gl.isContextLost()) return;
      const r = res;
      const k = scene.view.k;
      // World units per device pixel, for antialiasing.
      const aa = 1 / (k * dpr);
      gl.viewport(0, 0, pixelWidth, pixelHeight);

      const m = scene.membrane;
      const drawMembrane =
        !!(m && r.field && r.fieldTarget && r.composite) && scene.field.count > 0;
      const blend = Math.max(m?.blend ?? 0, 1e-3);
      if (drawMembrane && m && r.field && r.fieldTarget) {
        gl.bindFramebuffer(gl.FRAMEBUFFER, r.fieldTarget.fbo);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        const p = r.field;
        upload(p, scene.field);
        useView(p, scene);
        // Cover the whole falloff plus a couple of screen pixels for antialiasing.
        gl.uniform1f(p.u["u_pad"] ?? null, FIELD_CUTOFF * blend + 2 / k);
        gl.uniform1f(p.u["u_blend"] ?? null, blend);
        gl.uniform1f(p.u["u_edge"] ?? null, m.edgeWidth);
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.ONE, gl.ONE);
        gl.bindVertexArray(p.vao);
        gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, scene.field.count);
      }

      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

      if (drawMembrane && m && r.composite && r.fieldTarget) {
        const c = r.composite;
        gl.useProgram(c.program);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, r.fieldTarget.texture);
        gl.uniform1i(c.u["u_field"] ?? null, 0);
        gl.uniform1f(c.u["u_blend"] ?? null, blend);
        gl.uniform1f(c.u["u_pxPerWorld"] ?? null, k * dpr);
        gl.uniform1f(c.u["u_glow"] ?? null, m.glow);
        gl.bindVertexArray(c.vao);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }

      if (scene.lines.count > 0) {
        const p = r.line;
        upload(p, scene.lines);
        useView(p, scene);
        gl.uniform1f(p.u["u_halfWidth"] ?? null, scene.lineHalfWidth);
        gl.uniform1f(p.u["u_aa"] ?? null, aa);
        gl.bindVertexArray(p.vao);
        gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, scene.lines.count);
      }

      if (scene.arrows.count > 0) {
        const p = r.arrow;
        upload(p, scene.arrows);
        useView(p, scene);
        gl.bindVertexArray(p.vao);
        gl.drawArraysInstanced(gl.TRIANGLES, 0, 6, scene.arrows.count);
      }

      if (scene.nodes.count > 0) {
        const p = r.node;
        upload(p, scene.nodes);
        useView(p, scene);
        gl.uniform1f(p.u["u_aa"] ?? null, aa);
        gl.bindVertexArray(p.vao);
        gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, scene.nodes.count);
      }

      if (scene.labels.count > 0 && atlasSource) {
        const p = r.label;
        upload(p, scene.labels);
        useView(p, scene);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, r.atlas);
        gl.uniform1i(p.u["u_atlas"] ?? null, 0);
        const c = scene.labelColor;
        gl.uniform3f(p.u["u_color"] ?? null, c[0], c[1], c[2]);
        gl.bindVertexArray(p.vao);
        gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, scene.labels.count);
      }

      gl.bindVertexArray(null);
      gl.disable(gl.BLEND);
    },
    destroy() {
      if (destroyed) return;
      destroyed = true;
      canvas.removeEventListener("webglcontextlost", onLost);
      canvas.removeEventListener("webglcontextrestored", onRestored);
      if (res && !gl.isContextLost()) deleteResources(gl, res);
      res = null;
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      canvas.remove();
    },
  };

  return renderer;
}
