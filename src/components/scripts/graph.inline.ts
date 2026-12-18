// @ts-nocheck
import {
  removeAllChildren,
  getBasePath,
  getFullSlugFromUrl,
  simplifySlug,
  resolveBasePath,
} from "@quartz-community/utils";
import {
  clamp,
  defaultDisplayOptions,
  defaultForceOptions,
  nodeRadius,
  nodeScale,
  repelStrength,
  sliderToStrength,
  textAlpha,
} from "./obsidian";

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

  Promise.all([
    loadScript("https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js"),
    loadScript("https://cdn.jsdelivr.net/npm/pixi.js@8/dist/pixi.js"),
  ])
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
    var PIXI = window.PIXI;

    if (!d3 || !PIXI) {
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

    // Resolves CSS color values containing calc()/var() that PixiJS cannot parse.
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

    async function renderGraph(graph, fullSlug, renderGeneration) {
      var slug = simplifySlug(fullSlug);
      if (slug === "") slug = "index";
      var visited = getVisited();
      removeAllChildren(graph);

      if (renderGeneration !== undefined && renderGeneration !== currentRenderGeneration) {
        console.log("[Graph] Stale render, skipping");
        return function () {};
      }

      var config = JSON.parse(graph.dataset["cfg"] || "{}");
      var display = config.display || {};
      var forces = config.forces || {};
      var enableDrag = config.drag;
      var enableZoom = config.zoom;
      var depth = config.depth;
      var scale = numberOr(config.scale, 1);
      var fontSize = numberOr(config.fontSize, 0.6);
      var removeTags = config.removeTags || [];
      var showTags = config.showTags;
      var showExternalLinks = config.showExternalLinks !== false;
      var focusOnHover = config.focusOnHover;

      var showArrows =
        typeof display.arrows === "boolean" ? display.arrows : defaultDisplayOptions.arrows;
      var textFadeThreshold = numberOr(
        display.textFadeThreshold,
        defaultDisplayOptions.textFadeThreshold,
      );
      var nodeSize = Math.max(0, numberOr(display.nodeSize, defaultDisplayOptions.nodeSize));
      var linkThickness = Math.max(
        0,
        numberOr(display.linkThickness, defaultDisplayOptions.linkThickness),
      );

      var centreStrength = sliderToStrength(
        numberOr(forces.centreForce, defaultForceOptions.centreForce),
      );
      var chargeStrength = repelStrength(
        numberOr(forces.repelForce, defaultForceOptions.repelForce),
      );
      var linkStrength = sliderToStrength(
        numberOr(forces.linkForce, defaultForceOptions.linkForce),
      );
      var linkDistance = Math.max(
        0,
        numberOr(forces.linkDistance, defaultForceOptions.linkDistance),
      );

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
      if (showExternalLinks) {
        externalRaw = (await getExternalLinks()) || {};
      }

      if (renderGeneration !== undefined && renderGeneration !== currentRenderGeneration) {
        return function () {};
      }

      var width = graph.offsetWidth;
      var height = Math.max(graph.offsetHeight, 250);

      var links = [];
      var linkKeys = new Set();
      var allTags = [];
      var validLinks = new Set(data.keys());

      function addLink(source, target) {
        var linkKey = source + "\n" + target;
        if (source === target || linkKeys.has(linkKey)) return;
        linkKeys.add(linkKey);
        links.push({ source: source, target: target });
      }

      data.forEach(function (details, source) {
        var outgoing = details.links || [];
        for (var i = 0; i < outgoing.length; i++) {
          var dest = simplifySlug(outgoing[i]);
          if (validLinks.has(dest)) {
            addLink(source, dest);
          }
        }

        if (showTags) {
          var tags = details.tags || [];
          for (var i = 0; i < tags.length; i++) {
            var tag = tags[i];
            if (removeTags.indexOf(tag) === -1) {
              var tagSlug = simplifySlug("tags/" + tag);
              if (allTags.indexOf(tagSlug) === -1) {
                allTags.push(tagSlug);
              }
              addLink(source, tagSlug);
            }
          }
        }
      });

      // External links are keyed by their URL, which can never clash with a slug.
      var externalTitles = new Map();
      for (var extKey in externalRaw) {
        var extSource = simplifySlug(extKey);
        if (!validLinks.has(extSource)) continue;
        var extLinks = externalRaw[extKey] || [];
        for (var i = 0; i < extLinks.length; i++) {
          var ext = extLinks[i];
          if (!ext || typeof ext.url !== "string") continue;
          if (!externalTitles.has(ext.url)) {
            externalTitles.set(ext.url, ext.text || ext.url);
          }
          addLink(extSource, ext.url);
        }
      }

      // Like Obsidian, node size reflects every link a note has, not just those in view.
      var weights = new Map();
      for (var i = 0; i < links.length; i++) {
        weights.set(links[i].source, (weights.get(links[i].source) || 0) + 1);
        weights.set(links[i].target, (weights.get(links[i].target) || 0) + 1);
      }

      var neighbourhood = new Set();
      if (depth >= 0) {
        var queue = [slug];
        var seen = new Set([slug]);
        for (var d = 0; d <= depth && queue.length > 0; d++) {
          var nextQueue = [];
          for (var qi = 0; qi < queue.length; qi++) {
            var cur = queue[qi];
            neighbourhood.add(cur);
            for (var li = 0; li < links.length; li++) {
              var link = links[li];
              if (link.source === cur && !seen.has(link.target)) {
                seen.add(link.target);
                nextQueue.push(link.target);
              }
              if (link.target === cur && !seen.has(link.source)) {
                seen.add(link.source);
                nextQueue.push(link.source);
              }
            }
          }
          queue = nextQueue;
        }
      } else {
        validLinks.forEach(function (id) {
          neighbourhood.add(id);
        });
        for (var i = 0; i < allTags.length; i++) {
          neighbourhood.add(allTags[i]);
        }
        externalTitles.forEach(function (_text, url) {
          neighbourhood.add(url);
        });
      }

      // Positions are left unset so d3 lays the nodes out in a spiral around the centre.
      var nodes = [];
      var nodeMap = new Map();
      neighbourhood.forEach(function (url) {
        var isExternal = externalTitles.has(url);
        var isTag = !isExternal && url.startsWith("tags/");
        var text = isExternal
          ? externalTitles.get(url)
          : isTag
            ? "#" + url.substring(5)
            : data.get(url)?.title || url;
        var nodeTags = isTag || isExternal ? [] : data.get(url)?.tags || [];
        var node = {
          id: url,
          text: text,
          tags: nodeTags,
          external: isExternal,
          radius: nodeRadius(weights.get(url) || 0, nodeSize),
        };
        nodes.push(node);
        nodeMap.set(url, node);
      });

      var graphLinks = [];
      for (var i = 0; i < links.length; i++) {
        var link = links[i];
        if (neighbourhood.has(link.source) && neighbourhood.has(link.target)) {
          var sourceNode = nodeMap.get(link.source);
          var targetNode = nodeMap.get(link.target);
          if (sourceNode && targetNode) {
            graphLinks.push({ source: sourceNode, target: targetNode });
          }
        }
      }

      var styles = getComputedStyle(document.documentElement);
      var secondary = resolveColor(styles.getPropertyValue("--secondary").trim(), "#c792ea");
      var tertiary = resolveColor(styles.getPropertyValue("--tertiary").trim(), "#82aaff");
      var gray = resolveColor(styles.getPropertyValue("--gray").trim(), "#6c6c6c");
      var lightgray = resolveColor(styles.getPropertyValue("--lightgray").trim(), "#d4d4d4");
      var dark = resolveColor(styles.getPropertyValue("--dark").trim(), "#1a1a1a");
      var light = resolveColor(styles.getPropertyValue("--light").trim(), "#f5f5f5");
      var bodyFont = styles.getPropertyValue("--bodyFont").trim() || "inherit";

      var app = new PIXI.Application();
      await app.init({
        width: width,
        height: height,
        antialias: true,
        backgroundAlpha: 0,
        resolution: window.devicePixelRatio || 1,
        autoDensity: true,
        eventMode: "static",
      });

      graph.appendChild(app.canvas);

      var stage = new PIXI.Container();
      app.stage.addChild(stage);

      // Same forces as Obsidian's graph worker: x/y pull towards the centre, many-body repulsion
      // between every node, link springs scaled from d3's degree-based default, and collision.
      var linkSpring = d3.forceLink(graphLinks).distance(linkDistance);
      var defaultLinkStrength = linkSpring.strength();
      linkSpring.strength(function (l, i, all) {
        return linkStrength * defaultLinkStrength(l, i, all);
      });

      var simulation = d3
        .forceSimulation(nodes)
        .force("charge", d3.forceManyBody().strength(chargeStrength).distanceMin(30))
        .force("x", d3.forceX(0).strength(centreStrength))
        .force("y", d3.forceY(0).strength(centreStrength))
        .force("link", linkSpring)
        .force(
          "collide",
          d3
            .forceCollide(function (d) {
              return Math.max(60, d.radius);
            })
            .strength(0.5),
        );

      var linkGfx = new PIXI.Graphics();
      var arrowGfx = new PIXI.Graphics();
      var nodesContainer = new PIXI.Container();
      var labelsContainer = new PIXI.Container();
      linkGfx.eventMode = "none";
      arrowGfx.eventMode = "none";
      labelsContainer.eventMode = "none";
      stage.addChild(linkGfx);
      stage.addChild(arrowGfx);
      stage.addChild(nodesContainer);
      stage.addChild(labelsContainer);

      var nodeRenderData = [];
      var linkRenderData = [];
      var hoveredNodeId = null;
      var dragStartTime = 0;
      var dragging = false;
      var dirty = true;
      // Keep the whole graph in view while it settles, until the user pans, zooms or drags.
      var autoFit = true;
      var currentTransform = d3.zoomIdentity;
      var zoomBehavior = null;
      var canvasSelection = d3.select(app.canvas);

      function nodeColor(d) {
        var isCurrent = d.id === slug;
        if (isCurrent) {
          return secondary;
        } else if (d.external) {
          return secondary;
        } else if (visited.has(d.id) || d.id.startsWith("tags/")) {
          return tertiary;
        } else {
          return gray;
        }
      }

      function updateHoverInfo(newHoveredId) {
        hoveredNodeId = newHoveredId;
        dirty = true;

        var hoveredNeighbours = new Set();
        for (var i = 0; i < linkRenderData.length; i++) {
          var linkData = linkRenderData[i].simulationData;
          var isActive =
            newHoveredId !== null &&
            (linkData.source.id === newHoveredId || linkData.target.id === newHoveredId);
          linkRenderData[i].active = isActive;
          if (isActive) {
            hoveredNeighbours.add(linkData.source.id);
            hoveredNeighbours.add(linkData.target.id);
          }
        }

        if (newHoveredId !== null) {
          hoveredNeighbours.add(newHoveredId);
        }

        for (var i = 0; i < nodeRenderData.length; i++) {
          nodeRenderData[i].active = hoveredNeighbours.has(nodeRenderData[i].simulationData.id);
        }
      }

      function openNode(n) {
        if (n.external) {
          window.open(n.id, "_blank", "noopener,noreferrer");
        } else {
          window.location.href = resolveBasePath(n.id);
        }
      }

      for (var i = 0; i < nodes.length; i++) {
        var node = nodes[i];
        var isTagNode = !node.external && node.id.startsWith("tags/");
        var color = nodeColor(node);

        var label = new PIXI.Text({
          text: node.text,
          style: {
            fontSize: fontSize * 15,
            fill: dark,
            fontFamily: bodyFont,
          },
          resolution: window.devicePixelRatio * 4,
        });
        label.anchor.set(0.5, 0);
        label.alpha = 0;
        label.visible = false;
        labelsContainer.addChild(label);

        var gfx = new PIXI.Graphics();
        if (node.external) {
          // External links are hollow diamonds, so they stand apart from notes and tags.
          var r = node.radius;
          gfx.poly([0, -r, r, 0, 0, r, -r, 0]);
          gfx.fill({ color: light });
          gfx.stroke({ width: r / 4, color: color });
        } else {
          gfx.circle(0, 0, node.radius);
          gfx.fill({ color: isTagNode ? light : color });
          if (isTagNode) {
            gfx.stroke({ width: node.radius / 4, color: tertiary });
          }
        }

        gfx.eventMode = "static";
        gfx.cursor = "pointer";
        gfx.label = node.id;

        (function (n, g) {
          g.on("pointerover", function () {
            if (!dragging) updateHoverInfo(n.id);
          });

          g.on("pointerleave", function () {
            if (!dragging) updateHoverInfo(null);
          });
        })(node, gfx);

        nodesContainer.addChild(gfx);

        nodeRenderData.push({
          simulationData: node,
          gfx: gfx,
          label: label,
          active: false,
        });
      }

      // Obsidian draws one line for a pair of notes that link to each other, but an arrow for each.
      for (var i = 0; i < graphLinks.length; i++) {
        var link = graphLinks[i];
        var hasReverse = linkKeys.has(link.target.id + "\n" + link.source.id);
        linkRenderData.push({
          simulationData: link,
          drawLine: !(hasReverse && link.source.id.localeCompare(link.target.id) < 0),
          active: false,
        });
      }

      function applyTransform(transform) {
        currentTransform = transform;
        stage.scale.set(transform.k, transform.k);
        stage.position.set(transform.x, transform.y);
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
        var dragSubject = function (event) {
          var k = currentTransform.k;
          var mouseX = (event.x - currentTransform.x) / k;
          var mouseY = (event.y - currentTransform.y) / k;
          var scaleK = nodeScale(k);
          var closest = null;
          var closestDist = Infinity;

          for (var i = 0; i < nodes.length; i++) {
            var n = nodes[i];
            var dx = mouseX - n.x;
            var dy = mouseY - n.y;
            var dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < n.radius * scaleK + 4 / k && dist < closestDist) {
              closest = n;
              closestDist = dist;
            }
          }
          return closest;
        };

        var dragStarted = function (event) {
          // Reheat the way Obsidian does while a node is held, rather than at full strength.
          if (!event.active) {
            simulation.alpha(Math.max(simulation.alpha(), 0.3)).alphaTarget(0.3).restart();
          }
          event.subject.fx = event.subject.x;
          event.subject.fy = event.subject.y;
          dragStartTime = Date.now();
          dragging = true;
          autoFit = false;
          updateHoverInfo(event.subject.id);
        };

        var dragDragged = function (event) {
          event.subject.fx += event.dx / currentTransform.k;
          event.subject.fy += event.dy / currentTransform.k;
        };

        var dragEnded = function (event) {
          if (!event.active) simulation.alphaTarget(0);
          event.subject.fx = null;
          event.subject.fy = null;
          dragging = false;
          updateHoverInfo(null);

          if (Date.now() - dragStartTime < 500) {
            openNode(event.subject);
          }
        };

        var drag = d3
          .drag()
          .container(app.canvas)
          .subject(dragSubject)
          .on("start", dragStarted)
          .on("drag", dragDragged)
          .on("end", dragEnded);

        canvasSelection.call(drag);
      } else {
        for (var i = 0; i < nodeRenderData.length; i++) {
          (function (nodeData) {
            nodeData.gfx.on("click", function () {
              openNode(nodeData.simulationData);
            });
          })(nodeRenderData[i]);
        }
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

      function renderNodes(k) {
        var scaleK = nodeScale(k);
        var labelAlpha = textAlpha(k, textFadeThreshold);

        for (var i = 0; i < nodeRenderData.length; i++) {
          var nodeData = nodeRenderData[i];
          var n = nodeData.simulationData;
          var isHovered = n.id === hoveredNodeId;
          var alpha = hoveredNodeId !== null && focusOnHover && !nodeData.active ? 0.2 : 1;

          nodeData.gfx.position.set(n.x, n.y);
          nodeData.gfx.scale.set(scaleK);
          nodeData.gfx.alpha = alpha;

          var label = nodeData.label;
          label.alpha = isHovered ? 1 : labelAlpha * alpha;
          label.visible = label.alpha > 0.001;
          if (label.visible) {
            // A hovered label stays readable however far the graph is zoomed out.
            label.scale.set(isHovered ? Math.max(scaleK, 1 / k) : scaleK);
            label.position.set(n.x, n.y + (n.radius + 5) * scaleK);
          }
        }
      }

      function renderLinks(k) {
        var scaleK = nodeScale(k);
        var hovering = hoveredNodeId !== null;
        // Dividing by the zoom keeps lines and arrows the same size on screen at any zoom level.
        var lineWidth = linkThickness / k;
        var arrowSize = (2 * Math.sqrt(linkThickness)) / k;

        linkGfx.clear();
        arrowGfx.clear();

        // Two passes so highlighted links are batched together and drawn on top.
        for (var pass = 0; pass < 2; pass++) {
          var highlighted = pass === 1;
          var hasLines = false;
          var hasArrows = false;

          for (var i = 0; i < linkRenderData.length; i++) {
            var linkData = linkRenderData[i];
            if (linkData.active !== highlighted) continue;

            var s = linkData.simulationData.source;
            var t = linkData.simulationData.target;
            if (linkData.drawLine) {
              linkGfx.moveTo(s.x, s.y).lineTo(t.x, t.y);
              hasLines = true;
            }

            if (!showArrows) continue;
            var dx = t.x - s.x;
            var dy = t.y - s.y;
            var dist = Math.sqrt(dx * dx + dy * dy);
            if (!(dist > lineWidth)) continue;

            // Obsidian's arrowhead, (0,0) (-4,-2) (-3,0) (-4,2), with its tip on the target's edge.
            var ux = dx / dist;
            var uy = dy / dist;
            var tipOffset = t.radius * scaleK + 1 / k;
            var tipX = t.x - ux * tipOffset;
            var tipY = t.y - uy * tipOffset;
            arrowGfx
              .moveTo(tipX, tipY)
              .lineTo(tipX + arrowSize * (-4 * ux + 2 * uy), tipY + arrowSize * (-4 * uy - 2 * ux))
              .lineTo(tipX - arrowSize * 3 * ux, tipY - arrowSize * 3 * uy)
              .lineTo(tipX + arrowSize * (-4 * ux - 2 * uy), tipY + arrowSize * (-4 * uy + 2 * ux))
              .closePath();
            hasArrows = true;
          }

          var passAlpha = hovering && !highlighted ? 0.2 : 1;
          if (hasLines) {
            linkGfx.stroke({
              width: lineWidth,
              color: highlighted ? gray : lightgray,
              alpha: passAlpha,
            });
          }
          if (hasArrows) {
            arrowGfx.fill({ color: gray, alpha: passAlpha });
          }
        }
      }

      var stopAnimation = false;
      var firstFrame = true;
      function animate() {
        if (stopAnimation) return;

        if (autoFit) {
          stepAutoFit(firstFrame);
        }
        firstFrame = false;

        if (dirty) {
          dirty = false;
          renderNodes(currentTransform.k);
          renderLinks(currentTransform.k);
        }

        requestAnimationFrame(animate);
      }

      simulation.on("tick", function () {
        dirty = true;
      });
      animate();

      return function () {
        stopAnimation = true;
        simulation.stop();
        try {
          app.destroy(true);
        } catch (_) {
          // PixiJS may throw if WebGL context was already lost.
        }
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
