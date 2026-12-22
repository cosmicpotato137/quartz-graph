import { QuartzComponent } from '@quartz-community/types';

interface GraphDisplayOptions {
    /** Draw arrowheads showing which way each link points. */
    arrows: boolean;
    /** Lens scale (as log2) at which labels are fully visible; they fade out over the octave below. Obsidian's slider runs from -3 to 3. */
    textFadeThreshold: number;
    /** Node size multiplier. Obsidian's slider runs from 0.1 to 5. */
    nodeSize: number;
    /** Link thickness multiplier. Obsidian's slider runs from 0.1 to 5. */
    linkThickness: number;
    /**
     * Draw nodes and links as one smooth signed-distance-field membrane, so links melt into the nodes
     * they join. Needs WebGL2; browsers without it get plain lines.
     */
    organic: boolean;
    /** How far apart shapes start melting together, as a multiple of the default. 0.2 to 4. */
    organicBlend: number;
    /** Opacity of the soft halo around the membrane, 0 to 1. */
    organicGlow: number;
    /**
     * How the graph is fitted into the canvas. `"focus"` magnifies the area under the mouse;
     * `"scroll"` keeps a lens at the centre and lets you drag the graph underneath it, with nodes
     * shrinking away towards the edges. `"auto"` uses `"scroll"` on touch screens and `"focus"`
     * otherwise.
     */
    lens: "auto" | "focus" | "scroll";
    /** How much bigger nodes are at the lens centre than in the plain layout. 1 to 16. */
    lensMagnification: number;
    /**
     * Focus lens: how far outside the graph, in pixels, the mouse starts to draw nodes towards
     * itself. The pull grows in a straight line from nothing at this distance to `lensPull` at the
     * graph's edge; once the mouse is inside, the lens magnifies instead. 0 turns the pull off.
     */
    lensReach: number;
    /**
     * Focus lens: how strongly nodes are drawn towards a mouse approaching from outside, 0 to 0.9.
     * Nodes nearest the mouse grow as space contracts. 0 leaves them still until the mouse enters.
     */
    lensPull: number;
    /**
     * How much a link near the lens shortens its rest length, as a fraction of its normal length,
     * 0 to 0.9. Hovering pins the node and amplifies this pull on its links, while unrelated nodes
     * are repelled. The force simulation balances everything against the other forces.
     */
    lensLinkPull: number;
    /**
     * How close, in pixels from a node's edge, the lens centre must come for the node to start
     * pulling its links in. The pull eases up from nothing at this distance to full on the node.
     */
    lensLinkPullRadius: number;
    /**
     * Gap in pixels between the canvas edge and the box nodes are confined to, so nodes and their
     * labels near the rim aren't cut off.
     */
    lensInset: number;
    /**
     * Nodes the lens shrinks below this fraction of their plain size fade out, and are gone at two
     * thirds of it. 0 to 1; 0 never hides nodes.
     */
    lensHideScale: number;
    /**
     * Labels are shown within this many pixels of the lens centre and fade out by 1.5 times that.
     * 0 shows every label.
     */
    lensLabelRadius: number;
    /** How gently the lens follows the mouse: 0 snaps to it, 0.95 drifts after it. */
    lensSmoothing: number;
}
interface GraphForceOptions {
    /** Pulls every node towards the centre. Obsidian's slider runs from 0 to 1. */
    centreForce: number;
    /** Pushes all nodes and tags away from one another. Obsidian's slider runs from 0 to 20. */
    repelForce: number;
    /** Pulls linked nodes towards each other. Obsidian's slider runs from 0 to 1. */
    linkForce: number;
    /** Length links settle at when nothing else is pulling on them. Obsidian's slider runs from 30 to 500. */
    linkDistance: number;
}

interface D3Config {
    /** Drag nodes around (with the "focus" lens; the "scroll" lens drags the whole graph). */
    drag: boolean;
    /** @deprecated Ignored: the graph is always fitted to the canvas, and the lens replaces zooming. */
    zoom: boolean;
    depth: number;
    /** How spread out the graph is under the lens (1 = default). */
    scale: number;
    fontSize: number;
    removeTags: string[];
    showTags: boolean;
    /**
     * Show a button on the graph that hides tag nodes and recomputes the graph without them. The
     * choice is shared by every graph on the site and remembered between visits. Ignored when
     * `showTags` is off.
     */
    tagToggle: boolean;
    /** Show a node for each external (http/https) link. */
    showExternalLinks: boolean;
    focusOnHover?: boolean;
    /**
     * Width of the graph canvas: a number of pixels or any CSS length ("100%", "40rem", "90vw").
     * Defaults to the full width of the sidebar for the local graph, and `min(80vw, 80vh)` (a
     * square) for the global graph.
     */
    width?: number | string;
    /**
     * Height of the graph canvas: a number of pixels or any CSS length. Defaults to 250px for the
     * local graph, and the same as the width (a square) for the global graph.
     */
    height?: number | string;
    display: GraphDisplayOptions;
    forces: GraphForceOptions;
}
type PartialD3Config = Partial<Omit<D3Config, "display" | "forces">> & {
    display?: Partial<GraphDisplayOptions>;
    forces?: Partial<GraphForceOptions>;
};
interface GraphOptions {
    localGraph?: PartialD3Config;
    globalGraph?: PartialD3Config;
}
declare const _default: (userOpts?: Partial<GraphOptions>) => QuartzComponent;

export { type D3Config, _default as Graph, type GraphDisplayOptions, type GraphForceOptions, type GraphOptions, type PartialD3Config };
