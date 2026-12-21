---
"@quartz-community/graph": minor
---

Render the whole graph from a single WebGL2 canvas instead of PixiJS. Each frame is computed (D3 physics, then flat instance buffers) and then drawn in one pass per layer, with labels batched from a text atlas. PixiJS is no longer loaded.

Nodes and links are drawn as one smooth membrane using a 2D signed distance field, so links melt into the nodes they join and blend between their colours. New `display` options: `organic` (on by default), `organicBlend` and `organicGlow`. Node size now grows from the first link instead of only past six.
