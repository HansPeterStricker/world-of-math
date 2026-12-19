// The few nodes of a stop of a path on the page areas.html (todo B1397, decision 2 a; user, 19 December 2026: "B1397 wie
// empfohlen"): at a stop of the level "node" only the node of the stop and the nodes of its neighbours on the path stand in full
// colour with their names; every other node of the picture is pale (--blass) without its name, as outside a selection
// (area-select-dim.js), and keeps its tooltip and its click. The stops before the current one stand as small dots on a thin line
// in the order of the path (the trail). At a stop of another level (world map, area, list, relation, proof graph) nothing is
// toned down: there the address of the stop chooses what is shown.
// The one drawer of this picture (R3), called only by render of area-tour.js (R2: it draws, it changes no state and no view):
//   - the class tour-out at the nodes outside the kept keys, the class tour-dim at the <svg> (rules in area-explore.css);
//     nodes the page adds later (a redraw, a level of the table of thresholds) get their class through an observer of the
//     picture, once per frame, only while the toning holds;
//   - the trail: an <svg class="tour-spur"> over the picture in the host (pointer-events none) with a polyline through the
//     centres of the nodes of the stops 1 … n on the screen and a dot at each earlier stop; its points follow the nodes once per
//     frame while the toning holds (zooming and panning move the nodes, not the trail).
//   deps: svg, host.
//   api: draw({ keep: [keys], trail: [keys] }) or draw(null).
// Loaded before area-tour.js.
(function () {
  "use strict";
  window.AREA_TOUR_DIM = { create(deps) {
    const { svg, host } = deps;
    const NS = "http://www.w3.org/2000/svg";
    const NODES = "g.mk-knoten[data-key], g.zknoten[data-key], g.em-methode[data-key], g.knoten-alle g.knoten[data-key]";
    let shown = null, pending = 0, frame = 0, spur = null, sig = "";
    // ------------------------------------------------------------ the nodes outside
    function mark() {
      const keep = shown ? new Set(shown.keep) : null;
      svg.querySelectorAll(NODES).forEach((e) => e.classList.toggle("tour-out", !!keep && !keep.has(e.getAttribute("data-key"))));
    }
    const obs = typeof MutationObserver !== "undefined" ? new MutationObserver((ms) => {
      if (!shown || pending || !ms.some((m) => m.addedNodes.length)) return;
      pending = requestAnimationFrame(() => { pending = 0; if (shown) mark(); });
    }) : null;
    // ------------------------------------------------------------ the trail
    // the centre of the drawn node of key on the screen, relative to the host; the largest drawn copy if there are several
    function centreOf(key) {
      const hr = host.getBoundingClientRect();
      let best = null;
      svg.querySelectorAll(NODES).forEach((e) => {
        if (e.getAttribute("data-key") !== key) return;
        const r = e.getBoundingClientRect();
        if (!(r.width > 0)) return;
        if (!best || r.width > best.w) best = { x: r.left + r.width / 2 - hr.left, y: r.top + r.height / 2 - hr.top, w: r.width };
      });
      return best;
    }
    function drawTrail() {
      frame = 0;
      if (!shown || shown.trail.length < 2) { if (spur) spur.hidden = true; return; }
      const P = shown.trail.map(centreOf).filter(Boolean);
      const s = P.map((p) => p.x.toFixed(1) + "," + p.y.toFixed(1)).join(" ");
      if (s !== sig) {
        sig = s;
        if (!spur) {
          spur = document.createElementNS(NS, "svg");
          spur.setAttribute("class", "tour-spur");
          host.appendChild(spur);
        }
        spur.innerHTML = P.length < 2 ? "" : `<polyline points="${s}"/>` + P.slice(0, -1).map((p) => `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="3"/>`).join("");
      }
      spur.hidden = P.length < 2;
      frame = requestAnimationFrame(drawTrail);
    }
    // ------------------------------------------------------------ api
    function draw(t) {
      const on = !!(t && t.keep && t.keep.length);
      shown = on ? { keep: t.keep.slice(), trail: (t.trail || []).slice() } : null;
      svg.classList.toggle("tour-dim", on);
      if (on || svg.querySelector(".tour-out")) mark();
      if (obs) { obs.disconnect(); if (on) obs.observe(svg, { childList: true, subtree: true }); }
      if (frame) { cancelAnimationFrame(frame); frame = 0; }
      sig = "";
      if (on) drawTrail(); else if (spur) spur.hidden = true;
    }
    return { draw };
  } };
})();
