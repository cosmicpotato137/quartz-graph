# @quartz-community/graph

The Graph View component for Quartz - visualize your digital garden as an interactive network graph.

## Features

- 🕸️ **Interactive Network Graph** - Visualize connections between your pages
- 🎨 **Local & Global Views** - See connections to current page or explore the entire graph
- ⚡ **Smooth Animations** - D3 force simulation, drawn by a single WebGL2 canvas
- 🏷️ **Tag Support** - Visualize tags as nodes in the graph
- 🔗 **External Links** - Show each external link as its own node, labelled with its link text
- 🔍 **Lens** - The whole graph always fits the canvas; nodes grow under the mouse, or scroll past a lens on touch screens
- 💾 **Visited Tracking** - Highlights pages you've already visited
- ⌨️ **Keyboard Shortcuts** - Press `Ctrl/Cmd + G` to toggle the global graph

## Installation

```bash
npx quartz plugin add github:quartz-community/graph
```

## Usage

```yaml title="quartz.config.yaml"
plugins:
  - source: github:quartz-community/graph
    enabled: true
    layout:
      position: right
      priority: 10
```

The local and global graphs are configured separately. Each has `display` and `forces` groups that mirror the
**Display** and **Forces** sections of Obsidian's graph view settings:

```yaml title="quartz.config.yaml"
plugins:
  - source: github:quartz-community/graph
    enabled: true
    options:
      localGraph:
        depth: 1
        display:
          arrows: true
          textFadeThreshold: -1
      globalGraph:
        forces:
          centreForce: 0.6
          repelForce: 12
```

For advanced use cases, you can override in TypeScript:

```ts title="quartz.ts (override)"
import * as ExternalPlugin from "./.quartz/plugins";

ExternalPlugin.Graph({
  localGraph: {
    depth: 1,
    display: { arrows: true },
  },
  globalGraph: {
    depth: -1,
    forces: { repelForce: 15, linkDistance: 300 },
  },
});
```

## Configuration Options

```typescript
interface D3Config {
  /** Drag nodes around (with the "focus" lens; the "scroll" lens drags the whole graph) */
  drag: boolean;
  /** Deprecated and ignored: the lens replaces zooming and panning */
  zoom: boolean;
  /** Depth of connections to show (-1 for all) */
  depth: number;
  /** How spread out the graph is under the lens (1 = default) */
  scale: number;
  /** Label font size */
  fontSize: number;
  /** Tags to exclude */
  removeTags: string[];
  /** Show tags as nodes */
  showTags: boolean;
  /** Show a button that hides tag nodes and recomputes the graph without them */
  tagToggle: boolean;
  /** Show external (http/https) links as nodes */
  showExternalLinks: boolean;
  /** Dim non-hovered nodes on hover */
  focusOnHover?: boolean;
  /** Canvas width: pixels, or any CSS length ("100%", "40rem", "90vw") */
  width?: number | string;
  /** Canvas height: pixels, or any CSS length */
  height?: number | string;
  display: {
    /** Draw arrowheads showing which way each link points */
    arrows: boolean;
    /** Node scale at which labels fade in (-3 to 3); lower shows labels on smaller nodes */
    textFadeThreshold: number;
    /** Node size multiplier (0.1 to 5) */
    nodeSize: number;
    /** Link thickness multiplier (0.1 to 5) */
    linkThickness: number;
    /** Melt nodes and links into one smooth membrane (WebGL2; falls back to lines) */
    organic: boolean;
    /** How far apart shapes start melting together, relative to the default (0.2 to 4) */
    organicBlend: number;
    /** Opacity of the soft halo around the membrane (0 to 1) */
    organicGlow: number;
    /** "focus" magnifies around the mouse, "scroll" drags the graph under a fixed lens; "auto" picks by device */
    lens: "auto" | "focus" | "scroll";
    /** How much bigger nodes are at the lens centre (1 to 16) */
    lensMagnification: number;
    /** Pixels outside the graph at which the mouse starts drawing nodes towards itself (0 = off) */
    lensReach: number;
    /** How strongly nodes move towards a mouse approaching from outside (0 to 0.9) */
    lensPull: number;
    /** How much links near the lens shorten, rebalancing against the other forces (0 to 0.9) */
    lensLinkPull: number;
    /** Pixels from a node at which the lens starts making it pull its links in */
    lensLinkPullRadius: number;
    /** Pixels between the canvas edge and the box nodes are kept in */
    lensInset: number;
    /** Nodes shrunk below this fraction of their plain size fade out (0 to 1; 0 = never) */
    lensHideScale: number;
    /** Labels show within this many pixels of the lens centre (0 = everywhere) */
    lensLabelRadius: number;
    /** How gently the lens follows the mouse (0 = instantly, 0.95 = very slowly) */
    lensSmoothing: number;
  };
  forces: {
    /** Pull towards the centre (0 to 1) */
    centreForce: number;
    /** Push all nodes and tags away from one another (0 to 20) */
    repelForce: number;
    /** Pull linked nodes towards each other (0 to 1) */
    linkForce: number;
    /** Length links settle at (30 to 500) */
    linkDistance: number;
  };
}

interface GraphOptions {
  localGraph?: PartialD3Config; // Local page graph config
  globalGraph?: PartialD3Config; // Global graph config
}
```

Any option you leave out keeps its default, including individual keys inside `display` and `forces`.

## Organic Rendering

By default, nodes and links are drawn as one smooth shape: each node is a disc and each link a capsule that flares
where it meets its nodes and pinches to the link thickness in the middle. They are combined in a 2D signed distance
field with an exponential smooth-minimum, so links melt into their nodes like a membrane, and each link's colour runs
from one node's colour to the other's.

Every node also grows with its number of links, starting from the first one, up to a cap.

```yaml title="quartz.config.yaml"
plugins:
  - source: github:quartz-community/graph
    options:
      globalGraph:
        display:
          organicBlend: 2 # gooier
          organicGlow: 0 # no halo
      localGraph:
        display:
          organic: false # plain lines
```

Browsers that can't render to half-float textures fall back to plain lines.

Smoothing, glow, link width and arrows are fixed sizes in pixels, so they look the same wherever the lens makes nodes
bigger or smaller. On a dense graph that can make the membrane spongy; lower `organicBlend` to tighten it.

## Lens

There is no zooming or panning. The whole graph is always fitted inside the canvas, and a radial lens decides how big
each node is drawn, in the spirit of M. C. Escher's _Circle Limit_ prints: nodes are largest at the lens centre and
shrink towards the rim, which they never cross. Nodes squeezed small enough near the rim fade away, and nodes near the
lens centre shorten the rest length of their links, more the closer the lens comes. Repulsion, centering and collision
forces rebalance the layout around those shorter links, and linked nodes grow as they move into the lens. Hovering a
node creates a stronger focused view: the node is pinned in place and its incident links contract by up to 90%. While
hovering, the physics runs in two separate groups: the hovered node with its direct neighbours, and everything else.
Repulsion, collision and link springs act only within a group, so the neighbourhood settles around the hovered node
without being pushed by the rest, and the rest neither pushes nor is held by it; links between the two groups go slack.
The hovered group's pull towards the centre follows the mouse instead of the middle of the graph, while the rest keeps
its usual centre. The hovered node itself stays exactly where it is: it pushes and pulls its neighbours but is not moved.
The canvas fit is held during hover so the focused neighbourhood is not zoomed back out. Leaving hover releases the pin
and joins the groups back into one layout.

- **`focus`** (default with a mouse) - as the mouse comes within `lensReach` pixels of the graph, the nodes drift
  towards it and those nearest the mouse grow, more the closer it gets. Once it's inside, the lens follows the pointer:
  the nodes under it grow and spread apart while the rest compress towards the edges. Nodes can still be dragged.
- **`scroll`** (default on touch screens) - the lens stays at the centre, starting on the current page. Dragging moves
  the graph underneath it, with momentum, like the Apple Watch app grid: nodes are large in the middle, shrink towards
  the edges, and fade out once they're too small. Tap a node to open it.

`lens: "auto"` picks `scroll` when the main pointer is coarse (a touch screen) and `focus` otherwise. The global graph
opens as a square, so the lens has as much room in every direction.

### Tuning the lens

All of these go under `display`, separately for `localGraph` and `globalGraph`.

| Setting              | Default  | What it does                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| -------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `lens`               | `"auto"` | `"focus"`, `"scroll"`, or `"auto"` to pick by device.                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `lensMagnification`  | `5`      | How much bigger nodes are at the lens centre than in the plain layout, 1 to 16. Higher is a stronger zoom: the area under the lens spreads out more and the rest is squeezed harder against the rim. At 1 the lens does nothing.                                                                                                                                                                                                                                                                                                |
| `lensReach`          | `50`     | `focus` only. How many pixels outside the graph the mouse starts drawing nodes towards itself. The pull grows linearly from nothing at this distance to `lensPull` at the graph's edge. Inside, the lens magnifies instead, easing over without a jump. 0 turns the pull off.                                                                                                                                                                                                                                                   |
| `lensPull`           | `0.4`    | `focus` only. How strongly nodes move towards a mouse approaching from outside, 0 to 0.9. The lens runs in reverse: space contracts towards the point on the edge nearest the mouse, so nodes in the middle of the graph move furthest. Nodes grow by the inverse of the centre contraction nearest the mouse, easing back to normal size at the far rim.                                                                                                                                                                       |
| `lensLinkPull`       | `0.5`    | How much links near the lens shorten their rest length, as a fraction of their normal length, 0 to 0.9. Every node near the lens shortens its links, more the closer the lens is. On hover, the node is pinned and this pull is amplified up to 90% on its incident links, and the hovered neighbourhood and the rest are simulated separately (see Lens above). The D3 simulation balances link springs, repulsion, centering and collision forces, and the canvas fit is held until hover ends. 0 turns link contraction off. |
| `lensLinkPullRadius` | `100`    | How close, in pixels from a node's edge, the lens centre has to come before the node starts pulling. The pull eases up from nothing at this distance to full on the node. Larger values make the effect start earlier and blend between more nodes.                                                                                                                                                                                                                                                                             |
| `lensInset`          | `24`     | Pixels between the canvas edge and the box nodes are confined to. Raise it if node edges still touch the border. Labels are also kept inside the canvas: they slide in from the sides and move above nodes near the bottom.                                                                                                                                                                                                                                                                                                     |
| `lensHideScale`      | `0.9`    | When the lens shrinks a node below this fraction of its plain size it starts to fade, and it's gone at two thirds of it (0.6 by default). Higher hides more of the rim; 0 never hides nodes. Hiding grows with `lensMagnification`, since a stronger lens squeezes the rim harder.                                                                                                                                                                                                                                              |
| `lensLabelRadius`    | `160`    | Labels are shown within this many pixels of the lens centre and fade out by 1.5 times that, so only the area you're looking at is labelled. In `focus` mode this follows the lens strength, so with the mouse away every label is back. 0 shows every label.                                                                                                                                                                                                                                                                    |
| `lensSmoothing`      | `0.7`    | `focus` only. How gently the lens follows the mouse and fades in and out: 0 snaps to it, 0.95 drifts slowly after it.                                                                                                                                                                                                                                                                                                                                                                                                           |

These existing settings also change how the lens looks:

- `scale` spreads the graph out (above 1) or packs it in (below 1) before the lens is applied.
- `nodeSize` sets the plain node size that the lens magnifies or shrinks.
- `textFadeThreshold` and `fontSize` decide when labels fade in as their node grows, and how big they are. Labels grow
  with their node up to its plain size, then more slowly (by the square root), so text stays readable at high
  magnification. On hover, the hovered node and its direct neighbours always have full-opacity labels; every other label
  fades out, regardless of `focusOnHover`.
- `organicBlend` sets the membrane's smoothing, a fixed number of pixels; lower it if a squeezed rim looks spongy.

```yaml title="quartz.config.yaml"
plugins:
  - source: github:quartz-community/graph
    options:
      globalGraph:
        display:
          lens: focus
          lensMagnification: 8 # a very strong zoom
          lensReach: 120 # start drawing nodes in from further away
          lensPull: 0.6 # and draw them in harder
          lensLinkPull: 0.8 # pull the focused node's links in tight
          lensHideScale: 0.75 # hide fewer nodes at the rim
          lensLabelRadius: 0 # label everything
      localGraph:
        display:
          lens: scroll # Apple Watch-style everywhere
          lensMagnification: 3
```

## External Links

Every `http`/`https` link in a page gets its own node, connected to the pages that link to it. Two links to
different GitHub repositories are two nodes, and links to the same URL (ignoring any `#fragment`) share one.

- External link nodes are drawn as **hollow diamonds** outlined in the `--secondary` colour, so they stand apart from
  pages (filled circles) and tags (hollow circles).
- The label is the link's text. If a link has no text, or its text is the URL itself, the label is the URL's host and
  path. When several pages link to the same URL with different text, the first one found is used.
- Clicking an external link node opens the URL in a new tab.

External link nodes are on by default. Turn them off for either graph with `showExternalLinks`:

```yaml title="quartz.config.yaml"
plugins:
  - source: github:quartz-community/graph
    enabled: true
    options:
      localGraph:
        showExternalLinks: false
```

## Canvas Size

Set `width` and `height` on either graph. Numbers are pixels; strings can be any CSS length.

```yaml title="quartz.config.yaml"
plugins:
  - source: github:quartz-community/graph
    enabled: true
    options:
      localGraph:
        height: 400
      globalGraph:
        width: 90vw
        height: 85vh
```

Left unset, the local graph fills the sidebar's width and is 250px tall, and the global graph is a square
`min(80vw, 80vh)` (`min(90vw, 80vh)` on narrow screens). The lens is round, so a square shows it evenly in every
direction. A size set here replaces the narrow-screen size too, and the global graph never grows past the screen.
The canvas is sized when the graph is drawn, so a size relative to the window applies on the next page load or
navigation.

## Default Behavior

### Local Graph

By default, the local graph:

- Shows 1 level of connections (direct links only)
- Dragging enabled
- Lens picked by device (`focus` with a mouse, `scroll` on touch)
- Tags shown as nodes
- External links shown as nodes
- 250px height
- Displays on the right side of pages

### Global Graph

By default, the global graph:

- Shows all connections (depth: -1)
- Opens in a square modal when clicking the graph icon
- Keyboard shortcut: `Ctrl/Cmd + G`
- Focus on hover enabled (dims non-connected nodes)
- External links shown as nodes
- Click outside or press Escape to close

## How It Works

The Graph component fetches connection data from `/static/contentIndex.json` (generated by the ContentIndex emitter).
Each frame then runs in two stages:

1. **Compute** - the graph model is built once from the content index (`layout.ts`). Each frame, a D3 force
   simulation steps the node positions, the layout is fitted to the canvas and placed through the lens (`lens.ts`),
   and `scene.ts` turns the placed nodes and hover state into flat instance buffers in screen pixels, one per render
   pass. This stage is plain data with no WebGL, and is unit tested.
2. **Render** - `renderer.ts` uploads those buffers and draws everything into one WebGL2 canvas, back to front: the
   organic membrane (or plain lines), arrows, nodes, then labels. Labels are rasterised once into a texture atlas
   (`labels.ts`) and drawn as one batch. Shaders live in `shaders.ts`.

D3 is loaded from a CDN when the graph is first rendered, and is used only for physics.
The graph needs WebGL2, and shows a message in browsers without it.

Quartz's link crawler only records links between pages, so this plugin is also an emitter: it collects each page's
external links and writes them to `/static/graphExternalLinks.json`, which the graph fetches when external link nodes are
shown. The file isn't written when both graphs set `showExternalLinks: false`.

> [!info]
> Graph View requires the `ContentIndex` emitter plugin to be present in your Quartz configuration.

## Development

This is a first-party Quartz community plugin. It serves as both:

1. A production-ready Graph View component
2. A reference implementation for building Quartz community plugins

To build locally:

```bash
npm install
npm run build
```

The built `dist/` folder is committed so Quartz can use it as-is when installing the plugin from git, without
installing dependencies or building. Run `npm run build` and commit `dist/` along with any source change; CI fails if
they are out of sync.

## Documentation

See the [Quartz documentation](https://quartz.jzhao.xyz/features/graph%20view) for more information.

## License

MIT
