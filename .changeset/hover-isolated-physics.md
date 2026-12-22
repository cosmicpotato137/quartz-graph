---
"@quartz-community/graph": minor
---

While a node is hovered, the hovered node and its direct neighbours are simulated only against each other, and every other node only against the rest. Repulsion, collision and link springs no longer act between the two groups, and links between them go slack. This replaces the force that pushed unrelated nodes away from the hovered neighbourhood. Leaving hover joins the groups back into one layout.
