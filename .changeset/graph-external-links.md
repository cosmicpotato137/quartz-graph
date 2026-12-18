---
"@quartz-community/graph": minor
---

Show external links as nodes. Each `http`/`https` URL a page links to gets its own node, labelled with the link text and drawn as a hollow diamond so it stands apart from pages and tags; clicking it opens the URL in a new tab. On by default; set `showExternalLinks: false` on `localGraph` or `globalGraph` to hide them. The plugin is now also an emitter that writes `static/graphExternalLinks.json`.
