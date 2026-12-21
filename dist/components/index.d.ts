import { QuartzComponent } from '@quartz-community/types';

interface GraphDisplayOptions {
    /** Draw arrowheads showing which way each link points. */
    arrows: boolean;
    /** Zoom level (as log2) at which labels are fully visible; they fade out over the octave below. Obsidian's slider runs from -3 to 3. */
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
    drag: boolean;
    zoom: boolean;
    depth: number;
    /** Zoom relative to fitting the whole graph in view (1 = fit). */
    scale: number;
    fontSize: number;
    removeTags: string[];
    showTags: boolean;
    /** Show a node for each external (http/https) link. */
    showExternalLinks: boolean;
    focusOnHover?: boolean;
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
