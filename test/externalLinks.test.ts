import { mkdtemp, readFile, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import type { Element, ElementContent, Root } from "hast";
import type { BuildCtx, ProcessedContent } from "@quartz-community/types";
import { describe, expect, it } from "vitest";
import { buildExternalLinksIndex, collectExternalLinks, GraphExternalLinks } from "../src/emitter";

function a(href: string, ...children: ElementContent[]): Element {
  return { type: "element", tagName: "a", properties: { href }, children };
}

function text(value: string): ElementContent {
  return { type: "text", value };
}

function page(...children: Element[]): Root {
  return { type: "root", children: [{ type: "element", tagName: "p", properties: {}, children }] };
}

function content(slug: string, tree: Root, data: Record<string, unknown> = {}): ProcessedContent {
  return [tree, { data: { slug, ...data } }] as unknown as ProcessedContent;
}

describe("collectExternalLinks", () => {
  it("makes one entry per URL, labelled with the link text", () => {
    const tree = page(
      a("https://github.com/jackyzha0/quartz", text("Quartz repo")),
      a("https://github.com/d3/d3", text("D3")),
    );

    expect(collectExternalLinks(tree)).toEqual([
      { url: "https://github.com/jackyzha0/quartz", text: "Quartz repo" },
      { url: "https://github.com/d3/d3", text: "D3" },
    ]);
  });

  it("ignores internal, anchor and non-http links", () => {
    const tree = page(
      a("./other-note", text("Other")),
      a("#heading", text("Heading")),
      a("mailto:someone@example.com", text("Mail")),
      a("http://example.com", text("Example")),
    );

    expect(collectExternalLinks(tree)).toEqual([{ url: "http://example.com", text: "Example" }]);
  });

  it("strips the fragment and keeps the first link to a URL", () => {
    const tree = page(
      a("https://example.com/docs#intro", text("Docs")),
      a("https://example.com/docs#setup", text("Setup")),
    );

    expect(collectExternalLinks(tree)).toEqual([{ url: "https://example.com/docs", text: "Docs" }]);
  });

  it("reads nested text and skips the external link icon", () => {
    const icon: Element = { type: "element", tagName: "svg", properties: {}, children: [] };
    const strong: Element = {
      type: "element",
      tagName: "strong",
      properties: {},
      children: [text("Bold")],
    };
    const tree = page(a("https://example.com", strong, text("  name "), icon));

    expect(collectExternalLinks(tree)).toEqual([{ url: "https://example.com", text: "Bold name" }]);
  });

  it("falls back to the host and path when the text is empty or the URL itself", () => {
    const tree = page(
      a("https://github.com/d3/d3/"),
      a("https://example.com/page", text("https://example.com/page")),
    );

    expect(collectExternalLinks(tree)).toEqual([
      { url: "https://github.com/d3/d3/", text: "github.com/d3/d3" },
      { url: "https://example.com/page", text: "example.com/page" },
    ]);
  });
});

describe("buildExternalLinksIndex", () => {
  it("keys links by slug and leaves out unlisted pages and pages without links", () => {
    const index = buildExternalLinksIndex([
      content("notes/a", page(a("https://example.com", text("Example")))),
      content("notes/b", page(a("./a", text("A")))),
      content("notes/c", page(a("https://secret.example", text("Hidden"))), { unlisted: true }),
    ]);

    expect(index).toEqual({ "notes/a": [{ url: "https://example.com", text: "Example" }] });
  });
});

describe("GraphExternalLinks emitter", () => {
  it("writes static/graphExternalLinks.json", async () => {
    const output = await mkdtemp(path.join(os.tmpdir(), "graph-external-"));
    try {
      const plugin = GraphExternalLinks();
      expect(plugin.partialEmit).toBeDefined();

      const ctx = { argv: { output } } as unknown as BuildCtx;
      const written = await plugin.emit(
        ctx,
        [content("index", page(a("https://example.com", text("Example"))))],
        { css: [], js: [], additionalHead: [] },
      );

      const file = path.join(output, "static", "graphExternalLinks.json");
      expect(written).toEqual([file]);
      expect(JSON.parse(await readFile(file, "utf8"))).toEqual({
        index: [{ url: "https://example.com", text: "Example" }],
      });
    } finally {
      await rm(output, { recursive: true, force: true });
    }
  });

  it("writes nothing when both graphs hide external links", async () => {
    const plugin = GraphExternalLinks({
      localGraph: { showExternalLinks: false },
      globalGraph: { showExternalLinks: false },
    });
    const ctx = { argv: { output: "/nonexistent" } } as unknown as BuildCtx;

    expect(await plugin.emit(ctx, [], { css: [], js: [], additionalHead: [] })).toEqual([]);
  });
});
