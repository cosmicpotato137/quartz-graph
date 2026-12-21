---
"@quartz-community/graph": minor
---

Render the whole graph from a single WebGL2 canvas instead of PixiJS. Each frame is computed (D3 physics, a lens, then flat instance buffers in screen pixels) and then drawn in one pass per layer, with labels batched from a text atlas. PixiJS is no longer loaded.

Nodes and links are drawn as one smooth membrane using a 2D signed distance field, so links melt into the nodes they join and blend between their colours. New `display` options: `organic` (on by default), `organicBlend` and `organicGlow`. Effect sizes are fixed in pixels. Node size now grows from the first link instead of only past six.

Zooming and panning are replaced by a lens that keeps the whole graph inside the canvas. With a mouse, nodes drift towards the pointer as it comes within `lensReach` pixels of the graph, then grow around it once it's inside; on touch screens, the graph is dragged under a lens at the centre. Nodes near the lens draw their links in, more the closer it comes, nodes shrunk at the rim fade away, and labels show only near the lens. New `display` options: `lens`, `lensMagnification`, `lensReach`, `lensPull`, `lensLinkPull`, `lensLinkPullRadius`, `lensInset`, `lensHideScale`, `lensLabelRadius` and `lensSmoothing`. The global graph opens as a square. The `zoom` option is now ignored, and `scale` sets how spread out the graph is under the lens.
