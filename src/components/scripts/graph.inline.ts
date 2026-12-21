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
import { buildGraphModel, createSimulation } from "./layout";
import {
  clamp,
  defaultDisplayOptions,
  defaultForceOptions,
  repelStrength,
  sliderToStrength,
} from "./obsidian";
import { createRenderer } from "./renderer";
import { SHAPE_DIAMOND, SHAPE_DISC, applyHover, buildScene, createScene, hitTest } from "./scene";

// The graph runs in two stages each frame: compute (graph model, d3-force physics, then flat
// instance buffers in scene.ts) and render (one WebGL2 canvas, renderer.ts). D3 is only used for
// physics and for the zoom and drag gestures.

(function () {
  // Obsidian's zoom range.
  var MIN_ZOOM = 1 / 128;
  var MAX_ZOOM = 8;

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
      var enableZoom = config.zoom;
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
        showTags: config.showTags,
        removeTags: config.removeTags || [],
        nodeSize: Math.max(0, numberOr(display.nodeSize, defaultDisplayOptions.nodeSize)),
      });
      var nodes = model.nodes;

      var simulation = createSimulation(d3, model, {
        centreStrength: sliderToStrength(
          numberOr(forces.centreForce, defaultForceOptions.centreForce),
        ),
        chargeStrength: repelStrength(numberOr(forces.repelForce, defaultForceOptions.repelForce)),
        linkStrength: sliderToStrength(numberOr(forces.linkForce, defaultForceOptions.linkForce)),
        linkDistance: Math.max(0, numberOr(forces.linkDistance, defaultForceOptions.linkDistance)),
      });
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
      var height = Math.max(graph.offsetHeight, 250);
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

      var atlas = buildLabelAtlas(
        nodes.map(function (n) {
          return n.text;
        }),
        fontPx,
        bodyFont,
        dpr,
        renderer.maxTextureSize,
      );
      renderer.setLabelAtlas(atlas.canvas);

      var renderNodes = [];
      var renderById = new Map();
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

      var hoveredNodeId = null;
      var dragStartTime = 0;
      var dragging = false;
      var dirty = true;
      // Keep the whole graph in view while it settles, until the user pans, zooms or drags.
      var autoFit = true;
      var currentTransform = d3.zoomIdentity;
      var zoomBehavior = null;
      var canvasSelection = d3.select(canvas);
      renderer.onRestored = function () {
        dirty = true;
      };

      function updateHoverInfo(newHoveredId) {
        hoveredNodeId = newHoveredId;
        applyHover(renderNodes, renderLinks, newHoveredId);
        canvas.style.cursor = newHoveredId !== null ? "pointer" : "";
        dirty = true;
      }

      function openNode(n) {
        if (n.external) {
          window.open(n.id, "_blank", "noopener,noreferrer");
        } else {
          window.location.href = resolveBasePath(n.id);
        }
      }

      /** The node under a point in canvas CSS pixels, or null. */
      function nodeAt(px, py) {
        var t = currentTransform;
        return hitTest(nodes, (px - t.x) / t.k, (py - t.y) / t.k, t.k);
      }

      function pointerPosition(event) {
        var rect = canvas.getBoundingClientRect();
        return [event.clientX - rect.left, event.clientY - rect.top];
      }

      function onPointerMove(event) {
        // Leave hover alone while a node is held or the view is being panned.
        if (dragging || event.buttons !== 0) return;
        var p = pointerPosition(event);
        var n = nodeAt(p[0], p[1]);
        var id = n ? n.id : null;
        if (id !== hoveredNodeId) updateHoverInfo(id);
      }

      function onPointerLeave() {
        if (!dragging && hoveredNodeId !== null) updateHoverInfo(null);
      }

      function onClick(event) {
        var p = pointerPosition(event);
        var n = nodeAt(p[0], p[1]);
        if (n) openNode(n);
      }

      canvas.addEventListener("pointermove", onPointerMove);
      canvas.addEventListener("pointerleave", onPointerLeave);

      function applyTransform(transform) {
        currentTransform = transform;
        dirty = true;
      }

      function setTransform(transform) {
        if (zoomBehavior) {
          // Routed through d3-zoom so its internal state stays in sync for the next gesture.
          canvasSelection.call(zoomBehavior.transform, transform);
        } else {
          applyTransform(transform);
        }
      }

      function fittedTransform() {
        var minX = Infinity;
        var minY = Infinity;
        var maxX = -Infinity;
        var maxY = -Infinity;
        for (var i = 0; i < nodes.length; i++) {
          var n = nodes[i];
          if (n.x < minX) minX = n.x;
          if (n.x > maxX) maxX = n.x;
          if (n.y < minY) minY = n.y;
          if (n.y > maxY) maxY = n.y;
        }
        if (!isFinite(minX) || !isFinite(minY)) {
          return d3.zoomIdentity.translate(width / 2, height / 2);
        }

        var padding = 24;
        var fitX = Math.max(width - 2 * padding, 1) / Math.max(maxX - minX, 1);
        var fitY = Math.max(height - 2 * padding, 1) / Math.max(maxY - minY, 1);
        var k = clamp(Math.min(fitX, fitY, 1) * scale, MIN_ZOOM, MAX_ZOOM);
        return d3.zoomIdentity
          .translate(width / 2 - (k * (minX + maxX)) / 2, height / 2 - (k * (minY + maxY)) / 2)
          .scale(k);
      }

      function stepAutoFit(snap) {
        var target = fittedTransform();
        if (snap) {
          setTransform(target);
          return;
        }

        // Ease the zoom and the world point at the centre of the canvas towards the target.
        var t = currentTransform;
        var ease = 0.15;
        var k = t.k + (target.k - t.k) * ease;
        var cx = (width / 2 - t.x) / t.k;
        var cy = (height / 2 - t.y) / t.k;
        cx += ((width / 2 - target.x) / target.k - cx) * ease;
        cy += ((height / 2 - target.y) / target.k - cy) * ease;
        var next = d3.zoomIdentity.translate(width / 2 - k * cx, height / 2 - k * cy).scale(k);

        var settled =
          Math.abs(next.k - t.k) < t.k * 1e-4 &&
          Math.abs(next.x - t.x) < 0.05 &&
          Math.abs(next.y - t.y) < 0.05;
        if (!settled) {
          setTransform(next);
        }
      }

      if (enableDrag) {
        var drag = d3
          .drag()
          .container(canvas)
          .subject(function (event) {
            return nodeAt(event.x, event.y);
          })
          .on("start", function (event) {
            // Reheat the way Obsidian does while a node is held, rather than at full strength.
            if (!event.active) {
              simulation.alpha(Math.max(simulation.alpha(), 0.3)).alphaTarget(0.3);
            }
            event.subject.fx = event.subject.x;
            event.subject.fy = event.subject.y;
            dragStartTime = Date.now();
            dragging = true;
            autoFit = false;
            updateHoverInfo(event.subject.id);
          })
          .on("drag", function (event) {
            event.subject.fx += event.dx / currentTransform.k;
            event.subject.fy += event.dy / currentTransform.k;
          })
          .on("end", function (event) {
            if (!event.active) simulation.alphaTarget(0);
            event.subject.fx = null;
            event.subject.fy = null;
            dragging = false;
            updateHoverInfo(null);

            if (Date.now() - dragStartTime < 500) {
              openNode(event.subject);
            }
          });

        canvasSelection.call(drag);
      } else {
        canvas.addEventListener("click", onClick);
      }

      if (enableZoom) {
        zoomBehavior = d3
          .zoom()
          .extent([
            [0, 0],
            [width, height],
          ])
          .scaleExtent([MIN_ZOOM, MAX_ZOOM])
          .on("zoom", function (event) {
            if (event.sourceEvent) autoFit = false;
            applyTransform(event.transform);
          });

        canvasSelection.call(zoomBehavior);
      }

      var scene = createScene();
      var sceneInput = {
        nodes: renderNodes,
        links: renderLinks,
        hoveredId: null,
        view: currentTransform,
        options: sceneOptions,
        palette: palette,
      };

      // One loop: step the physics, then build the frame's instance buffers and draw them.
      var stopAnimation = false;
      var firstFrame = true;
      function animate() {
        if (stopAnimation) return;

        if (simulation.alpha() >= simulation.alphaMin()) {
          simulation.tick();
          dirty = true;
        }

        if (autoFit) {
          stepAutoFit(firstFrame);
        }
        firstFrame = false;

        if (dirty) {
          dirty = false;
          sceneInput.hoveredId = hoveredNodeId;
          sceneInput.view = currentTransform;
          buildScene(sceneInput, scene);
          renderer.render(scene);
        }

        requestAnimationFrame(animate);
      }
      animate();

      return function () {
        stopAnimation = true;
        simulation.stop();
        canvasSelection.on(".zoom", null).on(".drag", null);
        canvas.removeEventListener("pointermove", onPointerMove);
        canvas.removeEventListener("pointerleave", onPointerLeave);
        canvas.removeEventListener("click", onClick);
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
