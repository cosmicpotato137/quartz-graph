---
"@quartz-community/graph": minor
---

Add a "hide tags" button to the local and global graphs. It recomputes the graph without tag nodes (node sizes and layout included) and is shared by every graph on the site and remembered between visits. On by default when `showTags` is on; set `tagToggle: false` on `localGraph` or `globalGraph` to remove the button.
