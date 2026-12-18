import fs from "node:fs/promises";
import path from "node:path";
import type { Element, ElementContent, Root, RootContent } from "hast";
import type {
  BuildCtx,
  FilePath,
  ProcessedContent,
  QuartzEmitterPlugin,
} from "@quartz-community/types";
import { joinSegments } from "@quartz-community/utils";
import type { GraphOptions } from "./components/Graph";

/** Where the emitter writes the external links, relative to the output directory. */
export const externalLinksSlug = "static/graphExternalLinks";

export interface ExternalLink {
  /** The link's URL, without its `#fragment`. */
  url: string;
  /** The link text, used as the node's label. */
  text: string;
}

/** External links of each page, keyed by full slug. Pages without any are left out. */
export type ExternalLinksIndex = Record<string, ExternalLink[]>;

const httpUrl = /^https?:\/\//i;

function textContent(node: Element | ElementContent): string {
  if (node.type === "text") return node.value;
  if (node.type !== "element") return "";
  return node.children.map(textContent).join("");
}

function fallbackLabel(url: string): string {
  try {
    const parsed = new URL(url);
    return (parsed.hostname + parsed.pathname).replace(/\/+$/, "");
  } catch (_err) {
    return url;
  }
}

function visitElements(nodes: RootContent[], fn: (el: Element) => void) {
  for (const node of nodes) {
    if (node.type !== "element") continue;
    fn(node);
    visitElements(node.children, fn);
  }
}

/** Collects the http(s) links in a page, one per URL, labelled with the first link's text. */
export function collectExternalLinks(tree: Root): ExternalLink[] {
  const links = new Map<string, string>();
  visitElements(tree.children, (el) => {
    if (el.tagName !== "a") return;
    const href = el.properties?.href;
    if (typeof href !== "string" || !httpUrl.test(href)) return;

    const url = href.split("#")[0] ?? href;
    if (links.has(url)) return;

    const text = textContent(el).replace(/\s+/g, " ").trim();
    links.set(url, text && text !== href && text !== url ? text : fallbackLabel(url));
  });
  return Array.from(links, ([url, text]) => ({ url, text }));
}

/** Gathers the external links of every listed page. */
export function buildExternalLinksIndex(content: ProcessedContent[]): ExternalLinksIndex {
  const index: ExternalLinksIndex = {};
  for (const [tree, file] of content) {
    const data = file.data ?? {};
    if ((data as { unlisted?: unknown }).unlisted === true || !data.slug) continue;
    const links = collectExternalLinks(tree);
    if (links.length > 0) {
      index[data.slug] = links;
    }
  }
  return index;
}

/**
 * Writes `static/graphExternalLinks.json` so the graph can draw a node for each external link.
 * Quartz's link crawler only records internal links, so the graph collects external ones itself.
 */
export const GraphExternalLinks: QuartzEmitterPlugin<Partial<GraphOptions>> = (opts) => {
  const enabled =
    opts?.localGraph?.showExternalLinks !== false || opts?.globalGraph?.showExternalLinks !== false;

  const emitAll = async (ctx: BuildCtx, content: ProcessedContent[]): Promise<FilePath[]> => {
    if (!enabled) return [];

    const fp = joinSegments(ctx.argv.output, externalLinksSlug + ".json") as FilePath;
    await fs.mkdir(path.dirname(fp), { recursive: true });
    await fs.writeFile(fp, JSON.stringify(buildExternalLinksIndex(content)));
    return [fp];
  };

  return {
    name: "GraphExternalLinks",
    emit: (ctx, content) => emitAll(ctx, content),
    partialEmit: (ctx, content) => emitAll(ctx, content),
  };
};
