// @ts-nocheck
import {
  removeAllChildren,
  getBasePath,
  getFullSlugFromUrl,
  simplifySlug,
  resolveBasePath,
} from "@quartz-community/utils";
import { parseRgb } from "./color";
import { buildLabelAtlas } from "./labels";
import { buildGraphModel, createSimulation, pulledLinkDistance } from "./layout";
import {
  clamp,
  defaultDisplayOptions,
  defaultForceOptions,
  repelStrength,
  sliderToStrength,
} from "./obsidian";
import { clampCentre, distanceOutside, lensStrength, unproject } from "./lens";
import { createRenderer } from "./renderer";
import {
  SHAPE_DIAMOND,
  SHAPE_DISC,
  applyHover,
  buildScene,
  createScene,
  hitTest,
  labelScale,
  layoutNodeScale,
  projectNodes,
  pullWeights,
} from "./scene";

// The graph runs in two stages each frame. Compute: the graph model (layout.ts), a d3-force physics
// step, then fit + lens placement (lens.ts) and flat instance buffers in screen pixels (scene.ts).
// Render: one WebGL2 canvas (renderer.ts). D3 is only used for the physics.

(function () {
  // Limits on how far the layout is scaled to fit the canvas (Obsidian's zoom range).
  var MIN_ZOOM = 1 / 128;
  var MAX_ZOOM = 8;
  // Link pull: rest lengths are only updated once one moves by this fraction of the link distance,
  // and each update warms the simulation to at least this alpha so the springs can follow.
  var PULL_TOLERANCE = 0.01;
  var PULL_ALPHA = 0.1;

  function numberOr(value, fallback) {
    return typeof value === "number" && isFinite(value) ? value : fallback;
  }

  function getSlugFromUrl() {
    var slug = getFullSlugFromUrl();
    var base = getBasePath();
    if (base && slug.startsWith(base.replace(/^\//, ""))) {
      slug = slug.slice(base.replace(/^\//, "").length);
      if (slug.startsWith("/")) slug = slug.slice(1);
    }
    return slug;
  }

  function loadScript(src) {
    var existing = document.querySelector('script[src="' + src + '"]');
    if (existing) return Promise.resolve();
    return new Promise(function (resolve, reject) {
      var script = document.createElement("script");
      script.src = src;
      script.crossOrigin = "anonymous";
      script.onload = resolve;
      script.onerror = reject;
      document.head.appendChild(script);
    });
  }

  loadScript("https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js")
    .then(function () {
      initGraph();
    })
    .catch(function (err) {
      console.error("[Graph] Failed to load libraries:", err);
      var containers = document.querySelectorAll(".graph-container");
      for (var i = 0; i < containers.length; i++) {
        containers[i].textContent = "Graph could not load. Check your network connection.";
        containers[i].style.display = "flex";
        containers[i].style.alignItems = "center";
        containers[i].style.justifyContent = "center";
        containers[i].style.color = "var(--gray)";
        containers[i].style.fontSize = "0.9rem";
      }
    });

  function initGraph() {
    var d3 = window.d3;

    if (!d3) {
      console.error("[Graph] Libraries not loaded");
      return;
    }

    var localStorageKey = "graph-visited";

    // The "hide tags" toggle is shared by every graph on the site and remembered between visits.
    var hideTagsStorageKey = "graph-hide-tags";
    var hideTagsState = false;
    try {
      hideTagsState = localStorage.getItem(hideTagsStorageKey) === "true";
    } catch (err) {
      // Storage can be unavailable (e.g. private mode): the toggle then lasts until the next load.
    }

    function tagsHidden() {
      return hideTagsState;
    }

    function setHideTags(hide) {
      hideTagsState = hide;
      try {
        localStorage.setItem(hideTagsStorageKey, hide ? "true" : "false");
      } catch (err) {
        // See above.
      }
    }

    // Recompute every graph on the page, e.g. after the tag toggle changes what they contain.
    function rerenderAll() {
      renderLocal();
      if (anyGlobalGraphActive()) {
        showGlobalGraph();
      }
    }

    var tagIconSvg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/>' +
      '<line x1="7" y1="7" x2="7.01" y2="7"/>' +
      '<line class="graph-tags-toggle-slash" x1="3" y1="21" x2="21" y2="3"/></svg>';

    function addTagToggle(graph, hidden) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "graph-tags-toggle";
      button.innerHTML = tagIconSvg;
      button.setAttribute("aria-pressed", hidden ? "true" : "false");
      // A toggle button keeps one label; aria-pressed says whether tags are currently hidden.
      button.setAttribute("aria-label", "Hide tags");
      button.title = hidden ? "Show tags" : "Hide tags";
      button.addEventListener("click", function (e) {
        // Re-rendering detaches this button, so the document click handler would no longer see the
        // click as inside the global graph and would close it.
        e.stopPropagation();
        setHideTags(!tagsHidden());
        rerenderAll();
      });
      graph.appendChild(button);
    }

    // Written by the GraphExternalLinks emitter. Fetched once, and only if a graph shows them.
    var externalLinksData = null;
    function getExternalLinks() {
      if (!externalLinksData) {
        externalLinksData = fetch(resolveBasePath("static/graphExternalLinks.json"))
          .then(function (res) {
            return res.ok ? res.json() : {};
          })
          .catch(function (err) {
            console.warn("[Graph] Could not load external links:", err);
            return {};
          });
      }
      return externalLinksData;
    }

    function getVisited() {
      return new Set(JSON.parse(localStorage.getItem(localStorageKey) || "[]"));
    }

    function addToVisited(slug) {
      var visited = getVisited();
      visited.add(slug);
      localStorage.setItem(localStorageKey, JSON.stringify(Array.from(visited)));
    }

    // Resolves CSS color values containing calc()/var() into rgb() strings.
    // Uses a temp DOM element so the browser's CSS engine evaluates the expression.
    function resolveColor(value, fallback) {
      if (!value) return fallback;
      var el = document.createElement("div");
      el.style.color = value;
      el.style.position = "absolute";
      el.style.visibility = "hidden";
      document.body.appendChild(el);
      var resolved = getComputedStyle(el).color;
      el.remove();
      return resolved || fallback;
    }

    // Labels are rasterised once, so wait (briefly) for the body font rather than baking in a fallback.
    function waitForFont(font) {
      if (!document.fonts || !document.fonts.load) return Promise.resolve();
      return Promise.race([
        document.fonts.load(font).catch(function () {}),
        new Promise(function (resolve) {
          setTimeout(resolve, 1500);
        }),
      ]);
    }

    function showMessage(graph, text) {
      graph.textContent = text;
      graph.style.display = "flex";
      graph.style.alignItems = "center";
      graph.style.justifyContent = "center";
      graph.style.fontSize = "0.9rem";
    }

    async function renderGraph(graph, fullSlug, renderGeneration) {
      var slug = simplifySlug(fullSlug);
      if (slug === "") slug = "index";
      var visited = getVisited();
      removeAllChildren(graph);

      function isStale() {
        return renderGeneration !== undefined && renderGeneration !== currentRenderGeneration;
      }
      if (isStale()) return function () {};

      var config = JSON.parse(graph.dataset["cfg"] || "{}");
      var display = config.display || {};
      var forces = config.forces || {};
      var enableDrag = config.drag;
      var scale = numberOr(config.scale, 1);
      var fontSize = numberOr(config.fontSize, 0.6);
      var focusOnHover = !!config.focusOnHover;

      var sceneOptions = {
        organic:
          typeof display.organic === "boolean" ? display.organic : defaultDisplayOptions.organic,
        organicBlend: clamp(
          numberOr(display.organicBlend, defaultDisplayOptions.organicBlend),
          0.05,
          10,
        ),
        organicGlow: clamp(numberOr(display.organicGlow, defaultDisplayOptions.organicGlow), 0, 1),
        linkThickness: Math.max(
          0,
          numberOr(display.linkThickness, defaultDisplayOptions.linkThickness),
        ),
        arrows: typeof display.arrows === "boolean" ? display.arrows : defaultDisplayOptions.arrows,
        textFadeThreshold: numberOr(
          display.textFadeThreshold,
          defaultDisplayOptions.textFadeThreshold,
        ),
        focusOnHover: focusOnHover,
      };

      // --- 1. Compute: the graph model, then the physics that positions it. ---

      var data;
      try {
        var dataRaw = await fetchData;
        data = new Map();
        for (var key in dataRaw) {
          data.set(simplifySlug(key), dataRaw[key]);
        }
      } catch (err) {
        console.error("[Graph] Error loading data:", err);
        return function () {};
      }

      var canToggleTags = !!config.showTags && config.tagToggle !== false;
      var hideTags = canToggleTags && tagsHidden();

      var externalRaw = {};
      if (config.showExternalLinks !== false) {
        externalRaw = (await getExternalLinks()) || {};
      }
      if (isStale()) return function () {};

      var model = buildGraphModel({
        data: data,
        externalLinks: externalRaw,
        slug: slug,
        depth: config.depth,
        showTags: config.showTags && !hideTags,
        removeTags: config.removeTags || [],
        nodeSize: Math.max(0, numberOr(display.nodeSize, defaultDisplayOptions.nodeSize)),
      });
      var nodes = model.nodes;

      var baseLinkDistance = Math.max(
        0,
        numberOr(forces.linkDistance, defaultForceOptions.linkDistance),
      );
      var chargeStrength = repelStrength(
        numberOr(forces.repelForce, defaultForceOptions.repelForce),
      );
      var simulation = createSimulation(d3, model, {
        centreStrength: sliderToStrength(
          numberOr(forces.centreForce, defaultForceOptions.centreForce),
        ),
        chargeStrength: chargeStrength,
        linkStrength: sliderToStrength(numberOr(forces.linkForce, defaultForceOptions.linkForce)),
        linkDistance: baseLinkDistance,
      });
      var linkSpring = simulation.force("link");
      // Ticks are driven from the animation loop below, so layout and drawing share one frame.
      simulation.stop();

      // --- 2. Render: everything is drawn into a single WebGL2 canvas. ---

      var styles = getComputedStyle(document.documentElement);
      function themeColor(name, fallback) {
        return parseRgb(resolveColor(styles.getPropertyValue(name).trim(), fallback));
      }
      var secondary = themeColor("--secondary", "#c792ea");
      var tertiary = themeColor("--tertiary", "#82aaff");
      var palette = {
        gray: themeColor("--gray", "#6c6c6c"),
        lightgray: themeColor("--lightgray", "#d4d4d4"),
        dark: themeColor("--dark", "#1a1a1a"),
        light: themeColor("--light", "#f5f5f5"),
      };
      var bodyFont = styles.getPropertyValue("--bodyFont").trim() || "sans-serif";
      var fontPx = fontSize * 15;
      await waitForFont(fontPx + "px " + bodyFont);
      if (isStale()) {
        simulation.stop();
        return function () {};
      }

      var width = graph.offsetWidth;
      // The size comes from the stylesheet or the width/height options; 250px only if the box has none.
      var height = graph.offsetHeight || 250;
      var dpr = window.devicePixelRatio || 1;

      var canvas = document.createElement("canvas");
      canvas.style.display = "block";
      canvas.style.touchAction = "none";
      graph.appendChild(canvas);

      var renderer = null;
      try {
        renderer = createRenderer(canvas, width, height, dpr);
      } catch (err) {
        console.error("[Graph] Could not set up WebGL2:", err);
      }
      if (!renderer) {
        simulation.stop();
        canvas.remove();
        showMessage(graph, "The graph needs WebGL2, which this browser doesn't support.");
        return function () {};
      }
      sceneOptions.organic = sceneOptions.organic && renderer.organicSupported;
      if (canToggleTags) addTagToggle(graph, hideTags);

      var lensMode =
        display.lens === "focus" || display.lens === "scroll"
          ? display.lens
          : window.matchMedia && window.matchMedia("(pointer: coarse)").matches
            ? "scroll"
            : "focus";
      var magnification = clamp(
        numberOr(display.lensMagnification, defaultDisplayOptions.lensMagnification),
        1,
        16,
      );
      var lensReach = Math.max(0, numberOr(display.lensReach, defaultDisplayOptions.lensReach));
      var lensPull = clamp(numberOr(display.lensPull, defaultDisplayOptions.lensPull), 0, 0.9);
      var linkPull = clamp(
        numberOr(display.lensLinkPull, defaultDisplayOptions.lensLinkPull),
        0,
        0.9,
      );
      var linkPullRadius = Math.max(
        0,
        numberOr(display.lensLinkPullRadius, defaultDisplayOptions.lensLinkPullRadius),
      );
      // Hover is deliberately much stronger than merely passing close to a node.
      var hoverLinkPull = Math.min(0.9, linkPull * 1.8);
      var lensInset = clamp(
        numberOr(display.lensInset, defaultDisplayOptions.lensInset),
        0,
        Math.min(width, height) / 3,
      );
      var lensEffect = {
        hideScale: clamp(
          numberOr(display.lensHideScale, defaultDisplayOptions.lensHideScale),
          0,
          1,
        ),
        labelRadius: Math.max(
          0,
          numberOr(display.lensLabelRadius, defaultDisplayOptions.lensLabelRadius),
        ),
        labelStrength: 1,
      };
      // Fraction of the way the lens moves towards its target each frame (at 60 fps).
      var lensEase =
        1 - clamp(numberOr(display.lensSmoothing, defaultDisplayOptions.lensSmoothing), 0, 0.95);

      var atlas = buildLabelAtlas(
        nodes.map(function (n) {
          return n.text;
        }),
        fontPx,
        bodyFont,
        dpr,
        renderer.maxTextureSize,
        labelScale(magnification * layoutNodeScale(2)),
      );
      renderer.setLabelAtlas(atlas.canvas);

      var renderNodes = [];
      var renderById = new Map();
      var currentNode = null;
      for (var i = 0; i < nodes.length; i++) {
        var node = nodes[i];
        var color =
          node.id === slug || node.external
            ? secondary
            : visited.has(node.id) || node.tag
              ? tertiary
              : palette.gray;
        // Pages are solid circles, tags hollow circles, and external links hollow diamonds.
        var hollow = node.tag || node.external;
        var renderNode = {
          sim: node,
          screen: { x: 0, y: 0, scale: 1, visibility: 1, labelRange: 1 },
          shape: node.external ? SHAPE_DIAMOND : SHAPE_DISC,
          fill: hollow ? palette.light : color,
          stroke: color,
          strokeFactor: hollow ? 0.25 : 0,
          color: color,
          label: atlas.rects[i],
          active: false,
        };
        renderNodes.push(renderNode);
        renderById.set(node.id, renderNode);
        if (node.id === slug) currentNode = node;
      }

      // Obsidian draws one line for a pair of notes that link to each other, but an arrow for each.
      var renderLinks = model.links.map(function (link) {
        var hasReverse = model.linkKeys.has(link.target.id + "\n" + link.source.id);
        return {
          source: renderById.get(link.source.id),
          target: renderById.get(link.target.id),
          drawLine: !(hasReverse && link.source.id.localeCompare(link.target.id) < 0),
          active: false,
        };
      });

      // --- Lens: world -> layout (fit) -> screen (lens). ---

      var lens = {
        mode: lensMode,
        width: width,
        height: height,
        margin: lensInset,
        cx: width / 2,
        cy: height / 2,
        magnification: lensMode === "focus" ? 1 : magnification,
      };
      // Where the focus lens is heading (the pointer), and its magnification. With the mouse inside
      // the canvas that's `magnification`; outside, it dips below 1 so the lens contracts the graph
      // towards the mouse, from nothing `lensReach` pixels away to `lensPull` at the edge.
      // `strength` is 1 once the mouse is inside and 0 outside; labels and link pulls follow it.
      var lensTarget = [width / 2, height / 2];
      var lensMag = lens.magnification;
      var magTarget = lensMag;
      var strength = lensMode === "focus" ? 0 : 1;
      var strengthTarget = strength;
      // Links near the lens get shorter rest lengths, more the closer the lens is to either end.
      var pullWeightMap = new Map();
      // The rest lengths the link force is using, by link index.
      var restLengths = model.links.map(function () {
        return baseLinkDistance;
      });
      var nextRestLengths = restLengths.slice();
      // Set whenever nodes or the lens may have moved, so the pull weights need recomputing.
      var pullStale = true;
      var fit = { k: 1, x: width / 2, y: height / 2 };
      var firstFrame = true;
      // Scroll lens: the world point at the centre. Null follows the current page (or the middle of
      // the graph) until the user drags.
      var scrollFocus = null;
      var velocity = [0, 0];

      function graphBounds() {
        var b = { minX: Infinity, minY: Infinity, maxX: -Infinity, maxY: -Infinity };
        for (var i = 0; i < nodes.length; i++) {
          var n = nodes[i];
          if (n.x < b.minX) b.minX = n.x;
          if (n.x > b.maxX) b.maxX = n.x;
          if (n.y < b.minY) b.minY = n.y;
          if (n.y > b.maxY) b.maxY = n.y;
        }
        return b;
      }

      function defaultScrollFocus() {
        if (currentNode && isFinite(currentNode.x)) return [currentNode.x, currentNode.y];
        var b = graphBounds();
        return isFinite(b.minX) ? [(b.minX + b.maxX) / 2, (b.minY + b.maxY) / 2] : [0, 0];
      }

      /** Layout scale that fits bounds `b` inside the inset box, less `pad` pixels on each side. */
      function fitInside(b, pad) {
        var inner = 2 * (lensInset + Math.min(pad, Math.min(width, height) / 8));
        var fitX = Math.max(width - inner, 1) / Math.max(b.maxX - b.minX, 1);
        var fitY = Math.max(height - inner, 1) / Math.max(b.maxY - b.minY, 1);
        return clamp(Math.min(fitX, fitY, 1) * scale, MIN_ZOOM, MAX_ZOOM);
      }

      function targetFit() {
        var b = graphBounds();
        if (!isFinite(b.minX)) return { k: 1, x: width / 2, y: height / 2 };
        if (lensMode === "focus") {
          // The whole graph fits inside the inset box; the lens only rearranges it. Fit the node
          // centres first, then again leaving room for the nodes drawn at that size.
          var k = fitInside(b, 0);
          var pad = 0;
          for (var j = 0; j < nodes.length; j++) pad = Math.max(pad, nodes[j].radius);
          k = fitInside(b, pad * layoutNodeScale(k));
          return {
            k: k,
            x: width / 2 - (k * (b.minX + b.maxX)) / 2,
            y: height / 2 - (k * (b.minY + b.maxY)) / 2,
          };
        }
        // Scroll lens: size the layout so an average link spans about a quarter of the canvas at
        // the centre. Bigger graphs extend past the edges, and are dragged into view.
        var total = 0;
        for (var i = 0; i < model.links.length; i++) {
          var l = model.links[i];
          total += Math.hypot(l.target.x - l.source.x, l.target.y - l.source.y);
        }
        var mean = model.links.length > 0 ? total / model.links.length : 100;
        var ks = clamp(
          ((0.25 * Math.min(width, height)) / (magnification * Math.max(mean, 1))) * scale,
          MIN_ZOOM,
          MAX_ZOOM,
        );
        var f = scrollFocus || defaultScrollFocus();
        return { k: ks, x: width / 2 - ks * f[0], y: height / 2 - ks * f[1] };
      }

      /** Eases the fit and the lens towards their targets; true if anything moved. */
      function stepView(dt) {
        // Easing is per 60 fps frame, so the lens feels the same at any frame rate.
        var e = firstFrame ? 1 : 1 - Math.pow(1 - lensEase, dt / (1000 / 60));
        var target = targetFit();
        var moved = false;
        if (firstFrame) {
          fit = target;
          moved = true;
        } else if (dragged || hoveredNodeId !== null) {
          // Hold the fit while dragging or hovering, so focus forces don't zoom the node back out.
        } else {
          // In scroll mode the centre tracks the focus exactly, so dragging never lags.
          var ease = 0.15;
          var k = fit.k + (target.k - fit.k) * ease;
          var nx, ny;
          if (lensMode === "scroll") {
            var f = scrollFocus || defaultScrollFocus();
            nx = width / 2 - k * f[0];
            ny = height / 2 - k * f[1];
          } else {
            nx = fit.x + (target.x - fit.x) * ease;
            ny = fit.y + (target.y - fit.y) * ease;
          }
          moved =
            Math.abs(k - fit.k) > fit.k * 1e-4 ||
            Math.abs(nx - fit.x) > 0.01 ||
            Math.abs(ny - fit.y) > 0.01;
          fit = { k: k, x: nx, y: ny };
        }

        if (lensMode === "focus") {
          var c = clampCentre(lens, lensTarget[0], lensTarget[1]);
          var ec = dragged ? 1 : e;
          var lx = lens.cx + (c[0] - lens.cx) * ec;
          var ly = lens.cy + (c[1] - lens.cy) * ec;
          var ls = strength + (strengthTarget - strength) * e;
          if (Math.abs(ls - strengthTarget) < 1e-3) ls = strengthTarget;
          // Easing the magnification through 1 turns the pull into the lens without a jump.
          var lm = lensMag + (magTarget - lensMag) * e;
          if (Math.abs(lm - magTarget) < 1e-3) lm = magTarget;
          if (
            Math.abs(lx - lens.cx) > 0.01 ||
            Math.abs(ly - lens.cy) > 0.01 ||
            ls !== strength ||
            lm !== lensMag
          ) {
            moved = true;
          }
          lens.cx = lx;
          lens.cy = ly;
          strength = ls;
          lensMag = lm;
          lens.magnification = lensMag;
          lensEffect.labelStrength = strength;
        } else if (!pointer && (velocity[0] !== 0 || velocity[1] !== 0)) {
          // Momentum after a fling, slowing down like a scroll view.
          panBy(velocity[0] * dt, velocity[1] * dt);
          var decay = Math.pow(0.94, dt / 16);
          velocity[0] *= decay;
          velocity[1] *= decay;
          if (Math.hypot(velocity[0], velocity[1]) < 0.01) velocity = [0, 0];
          moved = true;
        }
        firstFrame = false;
        return moved;
      }

      /** Scroll lens: moves the graph by a screen-space delta, one to one at the centre. */
      function panBy(dx, dy) {
        if (!scrollFocus) scrollFocus = defaultScrollFocus();
        var perPixel = 1 / (fit.k * magnification);
        scrollFocus = [scrollFocus[0] - dx * perPixel, scrollFocus[1] - dy * perPixel];
      }

      /** The world point shown at a screen point. */
      function screenToWorld(sx, sy) {
        var u = unproject(lens, sx, sy);
        return [(u[0] - fit.x) / fit.k, (u[1] - fit.y) / fit.k];
      }

      // --- Interaction: hover, node dragging (focus lens), graph dragging (scroll lens), taps. ---

      var hoveredNodeId = null;
      var dirty = true;
      var pointer = null;
      // The node being dragged with the focus lens.
      var dragged = null;
      // Hover pinning is separate from dragging so leaving hover never releases a held node.
      var hoverPinned = null;
      // The hovered node and its direct neighbours. While it has any, they are simulated only
      // against each other, and the rest only against the rest.
      var hoverFocusIds = new Set();
      // Where the mouse last was over the canvas, in canvas pixels. While hovering, the hovered
      // group is pulled towards the world point under it.
      var mousePoint = null;
      renderer.onRestored = function () {
        dirty = true;
      };

      function releaseHoverPin() {
        if (hoverPinned && hoverPinned !== dragged) {
          hoverPinned.fx = null;
          hoverPinned.fy = null;
        }
        hoverPinned = null;
      }

      function pinHoveredNode() {
        if (hoveredNodeId !== null) {
          var renderNode = renderById.get(hoveredNodeId);
          hoverPinned = renderNode ? renderNode.sim : null;
        }
        if (hoverPinned && hoverPinned !== dragged) {
          hoverPinned.fx = hoverPinned.x;
          hoverPinned.fy = hoverPinned.y;
        }
      }

      function updateHoverInfo(newHoveredId) {
        if (newHoveredId === hoveredNodeId) return;
        releaseHoverPin();
        hoveredNodeId = newHoveredId;
        pinHoveredNode();
        applyHover(renderNodes, renderLinks, newHoveredId);
        hoverFocusIds.clear();
        for (var i = 0; i < renderNodes.length; i++) {
          if (renderNodes[i].active) hoverFocusIds.add(renderNodes[i].sim.id);
        }
        simulation.isolate(hoverFocusIds);
        updateFocusCentre();
        simulation.alpha(Math.max(simulation.alpha(), 0.2));
        if (!dragged) simulation.alphaTarget(newHoveredId !== null ? 0.18 : 0);
        pullStale = true;
        canvas.style.cursor = newHoveredId !== null ? "pointer" : "";
        dirty = true;
      }

      // Keep the hovered group's centre under the mouse. The fit is held while hovering, so this
      // only moves when the mouse or the lens does.
      function updateFocusCentre() {
        if (hoveredNodeId === null || !mousePoint) {
          simulation.focusCentre(null);
          return;
        }
        simulation.focusCentre(screenToWorld(mousePoint[0], mousePoint[1]));
      }

      function openNode(n) {
        if (n.external) {
          window.open(n.id, "_blank", "noopener,noreferrer");
        } else {
          window.location.href = resolveBasePath(n.id);
        }
      }

      function localPoint(event) {
        var rect = canvas.getBoundingClientRect();
        return [event.clientX - rect.left, event.clientY - rect.top];
      }

      function nodeIdAt(p) {
        var hit = hitTest(renderNodes, p[0], p[1]);
        return hit ? hit.sim.id : null;
      }

      function onPointerDown(event) {
        if (pointer || (event.pointerType === "mouse" && event.button !== 0)) return;
        var p = localPoint(event);
        mousePoint = p;
        var hit = hitTest(renderNodes, p[0], p[1]);
        pointer = {
          id: event.pointerId,
          start: p,
          last: p,
          lastTime: event.timeStamp,
          startTime: event.timeStamp,
          moved: false,
        };
        velocity = [0, 0];
        if (canvas.setPointerCapture) {
          try {
            canvas.setPointerCapture(event.pointerId);
          } catch (_) {
            // Synthetic pointers can't be captured.
          }
        }
        if (lensMode === "focus") {
          lensTarget = p;
          strengthTarget = 1;
          magTarget = magnification;
          if (hit && enableDrag) {
            // Reheat the way Obsidian does while a node is held, rather than at full strength.
            dragged = hit.sim;
            dragged.fx = dragged.x;
            dragged.fy = dragged.y;
            simulation.alpha(Math.max(simulation.alpha(), 0.3)).alphaTarget(0.3);
          }
        }
        updateHoverInfo(hit ? hit.sim.id : null);
      }

      function onPointerMove(event) {
        var p = localPoint(event);
        mousePoint = p;
        if (!pointer || event.pointerId !== pointer.id) {
          // Plain hovering; the focus lens follows the mouse from onWindowPointerMove.
          if (event.pointerType === "touch") return;
          updateHoverInfo(nodeIdAt(p));
          return;
        }

        var dx = p[0] - pointer.last[0];
        var dy = p[1] - pointer.last[1];
        var dt = Math.max(event.timeStamp - pointer.lastTime, 1);
        pointer.last = p;
        pointer.lastTime = event.timeStamp;
        if (Math.hypot(p[0] - pointer.start[0], p[1] - pointer.start[1]) > 6) pointer.moved = true;

        if (lensMode === "focus") {
          lensTarget = p;
          if (dragged) {
            // Keep the held node under the pointer, wherever the lens has put things.
            var w = screenToWorld(p[0], p[1]);
            dragged.fx = w[0];
            dragged.fy = w[1];
          }
        } else if (pointer.moved) {
          panBy(dx, dy);
          // Smoothed pointer velocity, in pixels per millisecond, for the fling.
          velocity = [0.7 * velocity[0] + (0.3 * dx) / dt, 0.7 * velocity[1] + (0.3 * dy) / dt];
          if (hoveredNodeId !== null) updateHoverInfo(null);
        }
        dirty = true;
      }

      function onPointerUp(event) {
        if (!pointer || event.pointerId !== pointer.id) return;
        var p = localPoint(event);
        var tap = !pointer.moved && event.timeStamp - pointer.startTime < 500;
        // A pause before letting go cancels the fling.
        if (event.timeStamp - pointer.lastTime > 80) velocity = [0, 0];
        if (dragged) {
          simulation.alphaTarget(0);
          dragged.fx = null;
          dragged.fy = null;
          dragged = null;
        }
        pinHoveredNode();
        if (hoveredNodeId !== null) simulation.alphaTarget(0.18);
        pointer = null;
        // A finger has no hover, so the focus lens lets go when it lifts.
        if (lensMode === "focus" && event.pointerType !== "mouse") {
          strengthTarget = 0;
          magTarget = 1;
        }
        if (event.type === "pointerup" && tap) {
          var hit = hitTest(renderNodes, p[0], p[1]);
          if (hit) openNode(hit.sim);
        }
        if (event.pointerType === "touch") updateHoverInfo(null);
        dirty = true;
      }

      function onPointerLeave(event) {
        if (pointer || event.pointerType === "touch") return;
        updateHoverInfo(null);
      }

      // The focus lens watches the mouse across the whole page, so it can start working before
      // the mouse reaches the graph.
      function onWindowPointerMove(event) {
        if (lensMode !== "focus" || event.pointerType === "touch") return;
        if (pointer && event.pointerId === pointer.id) return;
        var rect = canvas.getBoundingClientRect();
        var outside = distanceOutside(
          event.clientX,
          event.clientY,
          rect.left,
          rect.top,
          rect.left + rect.width,
          rect.top + rect.height,
        );
        // Inside: the full lens. Approaching from outside: a pull that grows linearly.
        var nextMag = outside > 0 ? 1 - lensPull * lensStrength(outside, lensReach) : magnification;
        var nextStrength = outside > 0 ? 0 : 1;
        if (nextMag === magTarget && nextMag === 1 && nextStrength === strengthTarget) return;
        lensTarget = [event.clientX - rect.left, event.clientY - rect.top];
        magTarget = nextMag;
        strengthTarget = nextStrength;
        dirty = true;
      }

      function onDocumentMouseLeave() {
        if (pointer) return;
        strengthTarget = 0;
        magTarget = 1;
        dirty = true;
      }

      canvas.addEventListener("pointerdown", onPointerDown);
      canvas.addEventListener("pointermove", onPointerMove);
      canvas.addEventListener("pointerup", onPointerUp);
      canvas.addEventListener("pointercancel", onPointerUp);
      canvas.addEventListener("pointerleave", onPointerLeave);
      window.addEventListener("pointermove", onWindowPointerMove, { passive: true });
      document.documentElement.addEventListener("mouseleave", onDocumentMouseLeave);

      var scene = createScene();
      var sceneInput = {
        nodes: renderNodes,
        links: renderLinks,
        hoveredId: null,
        options: sceneOptions,
        palette: palette,
        bounds: { width: width, height: height, padding: 4 },
      };

      function updateLinkPull() {
        if (!pullStale) return;
        pullStale = false;
        var hovering = hoveredNodeId !== null;
        pullWeightMap.clear();
        if (!hovering && linkPull > 0 && strength > 0) {
          projectNodes(renderNodes, fit, lens, lensEffect);
          pullWeights(renderNodes, lens.cx, lens.cy, linkPullRadius, pullWeightMap);
        }
        var amount = linkPull * strength;
        var change = 0;
        for (var i = 0; i < model.links.length; i++) {
          var link = model.links[i];
          var d = baseLinkDistance;
          if (hovering) {
            var incident = link.source.id === hoveredNodeId || link.target.id === hoveredNodeId;
            if (incident) d = pulledLinkDistance(baseLinkDistance, hoverLinkPull, 1, 0);
          } else {
            d = pulledLinkDistance(
              baseLinkDistance,
              amount,
              pullWeightMap.get(link.source.id) || 0,
              pullWeightMap.get(link.target.id) || 0,
            );
          }
          nextRestLengths[i] = d;
          change = Math.max(change, Math.abs(d - restLengths[i]));
        }
        // Only touch the simulation once a rest length has moved noticeably, so it can cool down
        // and the graph goes idle while the lens rests.
        if (!(change > PULL_TOLERANCE * Math.max(baseLinkDistance, 1))) return;
        var swap = restLengths;
        restLengths = nextRestLengths;
        nextRestLengths = swap;
        // D3 caches rest lengths when they're set, so hand it the new ones.
        linkSpring.distance(function (_link, index) {
          return restLengths[index];
        });
        // Wake the physics just enough for the springs to follow. Repulsion, centering and
        // collision then rebalance the layout around the new lengths.
        if (simulation.alpha() < PULL_ALPHA) simulation.alpha(PULL_ALPHA);
      }

      // One loop: update link rest lengths, step the physics, place everything through the fit and
      // lens, then build the frame's instance buffers and draw them.
      var stopAnimation = false;
      var lastTime = performance.now();
      function animate(now) {
        if (stopAnimation) return;
        var dt = Math.min(Math.max((now || performance.now()) - lastTime, 0), 50);
        lastTime = now || performance.now();

        if (stepView(dt)) {
          dirty = true;
          pullStale = true;
        }
        updateLinkPull();
        if (hoveredNodeId !== null) updateFocusCentre();
        if (simulation.alpha() >= simulation.alphaMin()) {
          simulation.tick();
          dirty = true;
          pullStale = true;
        }
        if (dragged && pointer) {
          // Re-pin every frame, so the held node sits exactly under the pointer.
          var w = screenToWorld(pointer.last[0], pointer.last[1]);
          dragged.fx = dragged.x = w[0];
          dragged.fy = dragged.y = w[1];
          dirty = true;
        }

        if (dirty) {
          dirty = false;
          projectNodes(renderNodes, fit, lens, lensEffect);
          sceneInput.hoveredId = hoveredNodeId;
          buildScene(sceneInput, scene);
          renderer.render(scene);
        }

        requestAnimationFrame(animate);
      }
      animate();

      return function () {
        stopAnimation = true;
        if (hoverPinned) {
          hoverPinned.fx = null;
          hoverPinned.fy = null;
        }
        hoverFocusIds.clear();
        simulation.stop();
        canvas.removeEventListener("pointerdown", onPointerDown);
        canvas.removeEventListener("pointermove", onPointerMove);
        canvas.removeEventListener("pointerup", onPointerUp);
        canvas.removeEventListener("pointercancel", onPointerUp);
        canvas.removeEventListener("pointerleave", onPointerLeave);
        window.removeEventListener("pointermove", onWindowPointerMove);
        document.documentElement.removeEventListener("mouseleave", onDocumentMouseLeave);
        renderer.destroy();
      };
    }

    var localCleanups = [];
    var globalCleanups = [];
    var currentRenderGeneration = 0;

    function cleanupLocal() {
      for (var i = 0; i < localCleanups.length; i++) {
        localCleanups[i]();
      }
      localCleanups = [];
    }

    function cleanupGlobal() {
      for (var i = 0; i < globalCleanups.length; i++) {
        globalCleanups[i]();
      }
      globalCleanups = [];
    }

    var globalContainers = [];
    var globalIcons = [];
    var documentClickHandler = null;
    var documentKeydownHandler = null;
    var iconClickHandler = null;

    function hideGlobalGraph() {
      cleanupGlobal();
      for (var i = 0; i < globalContainers.length; i++) {
        globalContainers[i].classList.remove("active");
        var sidebar = globalContainers[i].closest(".sidebar");
        if (sidebar) {
          sidebar.style.zIndex = "";
        }
      }
    }

    function anyGlobalGraphActive() {
      for (var i = 0; i < globalContainers.length; i++) {
        if (globalContainers[i].classList.contains("active")) {
          return true;
        }
      }
      return false;
    }

    function showGlobalGraph() {
      cleanupGlobal();
      var currentSlug = getSlugFromUrl();
      for (var i = 0; i < globalContainers.length; i++) {
        var container = globalContainers[i];
        container.classList.add("active");
        var sidebar = container.closest(".sidebar");
        if (sidebar) {
          sidebar.style.zIndex = "1";
        }

        var graphContainer = container.querySelector(".global-graph-container");
        if (graphContainer) {
          (function (gc) {
            renderGraph(gc, currentSlug, undefined)
              .then(function (cleanup) {
                globalCleanups.push(cleanup);
              })
              .catch(function (err) {
                console.error("[Graph] Global render error:", err);
              });
          })(graphContainer);
        }
      }
    }

    function toggleGlobalGraph() {
      if (anyGlobalGraphActive()) {
        hideGlobalGraph();
      } else {
        showGlobalGraph();
      }
    }

    function renderLocal() {
      cleanupLocal();
      var thisGeneration = ++currentRenderGeneration;
      var slug = getSlugFromUrl();
      addToVisited(slug);

      var localContainers = document.querySelectorAll(".graph-container");
      for (var i = 0; i < localContainers.length; i++) {
        (function (container) {
          renderGraph(container, slug, thisGeneration)
            .then(function (cleanup) {
              if (thisGeneration === currentRenderGeneration) {
                localCleanups.push(cleanup);
              }
            })
            .catch(function (err) {
              console.error("[Graph] Local render error:", err);
            });
        })(localContainers[i]);
      }
    }

    function handleNav(e) {
      var slug = e.detail ? e.detail.url : getSlugFromUrl();
      addToVisited(simplifySlug(slug));

      renderLocal();

      globalContainers = Array.from(document.querySelectorAll(".global-graph-outer"));

      if (iconClickHandler) {
        for (var i = 0; i < globalIcons.length; i++) {
          globalIcons[i].removeEventListener("click", iconClickHandler);
        }
      }

      globalIcons = Array.from(document.querySelectorAll(".global-graph-icon"));
      iconClickHandler = function () {
        toggleGlobalGraph();
      };
      for (var i = 0; i < globalIcons.length; i++) {
        globalIcons[i].addEventListener("click", iconClickHandler);
      }

      if (documentClickHandler) {
        document.removeEventListener("click", documentClickHandler);
      }
      documentClickHandler = function (e) {
        if (anyGlobalGraphActive()) {
          var inContainer = e.target.closest(".global-graph-container");
          var inIcon = e.target.closest(".global-graph-icon");
          if (!inContainer && !inIcon) {
            hideGlobalGraph();
          }
        }
      };
      document.addEventListener("click", documentClickHandler);

      if (documentKeydownHandler) {
        document.removeEventListener("keydown", documentKeydownHandler);
      }
      documentKeydownHandler = function (e) {
        if (e.key === "Escape") {
          if (anyGlobalGraphActive()) {
            hideGlobalGraph();
          }
          return;
        }

        if (e.key === "g" && (e.ctrlKey || e.metaKey) && !e.shiftKey) {
          e.preventDefault();
          toggleGlobalGraph();
        }
      };
      document.addEventListener("keydown", documentKeydownHandler);

      if (anyGlobalGraphActive()) {
        showGlobalGraph();
      }
    }

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", function () {
        handleNav({ detail: { url: getSlugFromUrl() } });
      });
    } else {
      handleNav({ detail: { url: getSlugFromUrl() } });
    }
    document.addEventListener("prenav", function () {
      cleanupLocal();
      cleanupGlobal();
    });
    document.addEventListener("nav", handleNav);
    document.addEventListener("render", handleNav);

    function handleThemeChange() {
      renderLocal();
      if (anyGlobalGraphActive()) {
        showGlobalGraph();
      }
    }
    document.addEventListener("themechange", handleThemeChange);
  }
})();
