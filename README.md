# @quartz-community/graph

The Graph View component for Quartz - visualize your digital garden as an interactive network graph.

## Features

- 🕸️ **Interactive Network Graph** - Visualize connections between your pages
- 🎨 **Local & Global Views** - See connections to current page or explore the entire graph
- ⚡ **Smooth Animations** - D3 force simulation, drawn by a single WebGL2 canvas
- 🏷️ **Tag Support** - Visualize tags as nodes in the graph
- 🔗 **External Links** - Show each external link as its own node, labelled with its link text
- 🖱️ **Interactive Controls** - Drag, zoom, and pan around the graph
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
  /** Enable node dragging */
  drag: boolean;
  /** Enable zooming */
  zoom: boolean;
  /** Depth of connections to show (-1 for all) */
  depth: number;
  /** Zoom relative to fitting the whole graph in view (1 = fit) */
  scale: number;
  /** Label font size */
  fontSize: number;
  /** Tags to exclude */
  removeTags: string[];
  /** Show tags as nodes */
  showTags: boolean;
  /** Show external (http/https) links as nodes */
  showExternalLinks: boolean;
  /** Dim non-hovered nodes on hover */
  focusOnHover?: boolean;
  display: {
    /** Draw arrowheads showing which way each link points */
    arrows: boolean;
    /** Zoom level at which labels fade in (-3 to 3); lower shows labels from further out */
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

## Default Behavior

### Local Graph

By default, the local graph:

- Shows 1 level of connections (direct links only)
- Dragging enabled
- Zoom enabled
- Tags shown as nodes
- External links shown as nodes
- 250px height
- Displays on the right side of pages

### Global Graph

By default, the global graph:

- Shows all connections (depth: -1)
- Opens in fullscreen modal when clicking the graph icon
- Keyboard shortcut: `Ctrl/Cmd + G`
- Focus on hover enabled (dims non-connected nodes)
- External links shown as nodes
- Click outside or press Escape to close

## How It Works

The Graph component fetches connection data from `/static/contentIndex.json` (generated by the ContentIndex emitter).
Each frame then runs in two stages:

1. **Compute** - the graph model is built once from the content index (`layout.ts`). Each frame, a D3 force
   simulation steps the node positions, and `scene.ts` turns positions, zoom and hover state into flat instance
   buffers, one per render pass. This stage is plain data with no WebGL, and is unit tested.
2. **Render** - `renderer.ts` uploads those buffers and draws everything into one WebGL2 canvas, back to front: the
   organic membrane (or plain lines), arrows, nodes, then labels. Labels are rasterised once into a texture atlas
   (`labels.ts`) and drawn as one batch. Shaders live in `shaders.ts`.

D3 is loaded from a CDN when the graph is first rendered, and is used only for physics and the zoom and drag gestures.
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
