import { GraphOptions } from './components/index.js';
export { D3Config, Graph, GraphDisplayOptions, GraphForceOptions, PartialD3Config } from './components/index.js';
import { QuartzEmitterPlugin } from '@quartz-community/types';

interface ExternalLink {
    /** The link's URL, without its `#fragment`. */
    url: string;
    /** The link text, used as the node's label. */
    text: string;
}
/** External links of each page, keyed by full slug. Pages without any are left out. */
type ExternalLinksIndex = Record<string, ExternalLink[]>;
/**
 * Writes `static/graphExternalLinks.json` so the graph can draw a node for each external link.
 * Quartz's link crawler only records internal links, so the graph collects external ones itself.
 */
declare const GraphExternalLinks: QuartzEmitterPlugin<Partial<GraphOptions>>;

export { type ExternalLink, type ExternalLinksIndex, GraphExternalLinks, GraphOptions };
