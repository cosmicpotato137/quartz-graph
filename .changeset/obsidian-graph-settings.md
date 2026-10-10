---
"@quartz-community/graph": major
---

Match Obsidian's graph view settings and physics. `localGraph` and `globalGraph` each take `display` (`arrows`, `textFadeThreshold`, `nodeSize`, `linkThickness`) and `forces` (`centreForce`, `repelForce`, `linkForce`, `linkDistance`) groups, with the same scales and defaults as Obsidian's sliders. The centre force now pulls nodes towards the middle instead of only recentring the graph, and the view zooms to fit the graph while it settles.

Breaking: the top-level `repelForce`, `centerForce`, `linkDistance`, `opacityScale` and `enableRadial` options are removed; use `forces.*` and `display.textFadeThreshold` instead. `scale` is now the zoom relative to fitting the whole graph in view, and defaults to `1` for both graphs.
