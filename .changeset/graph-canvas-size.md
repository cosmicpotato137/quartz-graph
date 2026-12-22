---
"@quartz-community/graph": minor
---

Add `width` and `height` options to `localGraph` and `globalGraph` to set the canvas size. Numbers are pixels; strings can be any CSS length (`"90vw"`, `"40rem"`). Unset, the sizes are as before. The local graph is no longer forced to be at least 250px tall, so it can be made smaller.
