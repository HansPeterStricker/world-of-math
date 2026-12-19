// The paths of areas.html (todo B994.3; report reports/B994 2026-12-07 Pfade vom Einstieg/brainstorming.md, section 2 and V1;
// specification of the tours reports/2026-11-10 Explore Kollektionen/spec.md, 1.6 and 3; glossary "Pfad", "Station", "Stufe";
// stops checked off and few nodes per stop: todo B1397, decisions 1 to 4 of 18 and 19 December 2026).
// A path is an entry of the kind "tour" of collections.js with its stops; each stop is a state of the page written as an object
// of address parameters. The page reaches a stop on the one path of every address (R1): go(n) sets the address of the stop
// with tour=<id>&stop=<n> as a new entry of the history, the hashchange reads it as any address (back and forward step through
// the stops), and fromAddress here reads tour= and stop= and draws the bar. The bar stands at the bottom of the picture: the
// title of the path and ×; a row with the short name of every stop, the shape of the kind of its node before it, the level and
// the title in its tooltip, a ✓ at every stop checked off (decision 1 a), the names of the strands of a path in strands and
// "claimed ›" before the first stop with only claimed material (todo B1400); the title and text of the stop; ‹ ›, "Stop n of N",
// the box "Done with this stop" and "k of N stops checked" or "Path complete ✓".
// Checking off (decision 3; user, 18 December 2026: "Der Nutzer kann Stationen auf dem Pfad abhaken, wenn man den Pfad später
// erneut aufruft, springt man an die erste Stelle, die man noch nicht abgehakt hat"): opening a stop does not count; the reader
// checks it off. The stops checked off stay in the browser (localStorage "areas.tour.<id>", the numbers of the stops from 0);
// start(id) and the entry page open the first stop not checked off (firstOpen). A path is complete when every stop is checked.
// Few nodes per stop (decision 2 a): at a stop of the level "node" the node of the stop and those of its neighbours on the path
// stay in full colour, every other node is pale, the earlier stops are dots on a thin line (area-tour-dim.js). This is the
// one thing a path shows that the reader could not set by hand (glossary "Pfad"); it holds while the address names the path.
// A click on the map keeps the path in the address and the bar on the screen; × ends the path (the address loses tour= and
// stop=, the view and the toning go back to what the address shows). Not done (spec 1.6): the declarative frame of a stop.
//   State: TOUR = { id, stop } (stop from 0) or null; in the address tour=<id>&stop=<n> (n from 1). The checked stops are no
//   state of the page but of the reader, kept in the browser.
//   Transitions: start(id), go(n), end(), check(n, on).
//   window.AREA_TOUR.create({ host, svg, writeHash, esc, richHtml, item(id), kindOf(key) })
//     -> { start, go, end, hashOf, hashParts, fromAddress, state }
//   window.AREA_TOUR.stopHash(stop) the address of a stop without "#"; window.AREA_TOUR.LEVELS the levels a stop may name;
//   window.AREA_TOUR.checked(id) the set of stops checked off; window.AREA_TOUR.firstOpen(it) the index of the first stop of
//   the path it not checked off (0 when all are checked).
// Created by area-explore.js (which owns the entries of the panel "Explore"); loaded before it, after area-tour-dim.js.
(function () {
  "use strict";
  const LEVELS = ["world map", "area", "node", "Lean", "proof graph", "section", "step", "list", "relation"];
  const stopHash = (stop) => Object.keys((stop && stop.state) || {}).map((k) => k + "=" + encodeURIComponent(String(stop.state[k]))).join("&");
  // ------------------------------------------------------------ the stops checked off (kept in the browser)
  const storeKey = (id) => "areas.tour." + id;
  function checked(id) {
    try { const a = JSON.parse(localStorage.getItem(storeKey(id)) || "[]"); return new Set(Array.isArray(a) ? a.filter(Number.isInteger) : []); } catch (e) { return new Set(); }
  }
  function keep(id, set) {
    try { localStorage.setItem(storeKey(id), JSON.stringify([...set].sort((a, b) => a - b))); } catch (e) { /* no storage: the checks last until the page is left */ }
  }
  function firstOpen(it) {
    const S = (it && it.stops) || [], C = checked(it.id);
    const i = S.findIndex((s, k) => !C.has(k));
    return i < 0 ? 0 : i;
  }
  // the shape of the kind of a node before the short name of its stop (decision 1 a; shapes of graphs/CLAUDE.md, section 6)
  const SHAPES = { concept: "◆", theorem: "●", conjecture: "○", method: "▲", theory: "⬟", program: "⬠" };
  function create(deps) {
    const { host, svg, writeHash, esc, richHtml, item, kindOf } = deps;
    const DIM = window.AREA_TOUR_DIM && svg ? window.AREA_TOUR_DIM.create({ svg, host }) : { draw() {} };
    let TOUR = null, bar = null;
    const stopsOf = (id) => { const it = item(id); return it && it.kind === "tour" && Array.isArray(it.stops) ? it.stops : []; };
    const nodeOf = (s) => (s && s.state && s.state.node) || null;
    // ------------------------------------------------------------ transitions
    // the address of stop n of the path id (the current path without id), else null; also the href of the card of the path in
    // the panel "Explore" (todo B996)
    function hashOf(n, id) {
      const tid = id || (TOUR && TOUR.id), S = stopsOf(tid);
      return S.length && n >= 0 && n < S.length ? "#" + stopHash(S[n]) + "&tour=" + encodeURIComponent(tid) + "&stop=" + (n + 1) : null;
    }
    function go(n, id) {
      const h = hashOf(n, id);
      if (h) location.hash = h;
    }
    function start(id) { go(firstOpen(item(id)), id); }
    function end() { if (!TOUR) return; TOUR = null; render(); writeHash(); }
    function check(n, on) {
      if (!TOUR) return;
      const C = checked(TOUR.id);
      if (on) C.add(n); else C.delete(n);
      keep(TOUR.id, C);
      render();
    }
    // ------------------------------------------------------------ address
    const hashParts = () => (TOUR ? ["tour=" + encodeURIComponent(TOUR.id), "stop=" + (TOUR.stop + 1)] : []);
    function fromAddress(q) {
      const id = q.get("tour"), n = parseInt(q.get("stop") || "1", 10) - 1, S = id ? stopsOf(id) : [];
      TOUR = S.length ? { id, stop: Math.min(Math.max(Number.isFinite(n) ? n : 0, 0), S.length - 1) } : null;
      render();
    }
    // ------------------------------------------------------------ drawing (no side effects, R2)
    const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);
    function shapeOf(s) {
      const k = nodeOf(s), kind = k && kindOf ? kindOf(k) : null;
      return kind && SHAPES[kind] ? `<span class="tl-form">${SHAPES[kind]}</span>` : "";
    }
    function row(S, n, C) {
      let out = "", strand = null, claimed = false;
      S.forEach((x, i) => {
        if (x.strand && x.strand !== strand) { out += `<span class="tl-strang">${esc(x.strand)}</span>`; strand = x.strand; }
        else if (i) out += '<span class="tl-pfeil">›</span>';
        if (x.claimed && !claimed) { out += '<span class="tl-grenze" title="From here on the material is only claimed: no expert has confirmed it yet">claimed ›</span>'; claimed = true; }
        const tip = cap(x.level || "") + ": " + (x.title || "");
        out += `<button class="tl-stufe${i === n ? " an" : ""}${C.has(i) ? " ab" : ""}" data-stop="${i}" title="${esc(tip)}">${shapeOf(x)}${esc(x.short || cap(x.level || ""))}${C.has(i) ? '<span class="tl-haken">✓</span>' : ""}</button>`;
      });
      return out;
    }
    function render() {
      if (!TOUR) { if (bar) bar.hidden = true; DIM.draw(null); return; }
      if (!bar) {
        bar = document.createElement("div"); // not aside: the general rule for aside in style.css (sticky, top 0, max-height) stretched the bar over the map (todo B1189)
        bar.className = "tour-leiste schwebe-karte";
        host.appendChild(bar);
        bar.addEventListener("click", onClick);
        bar.addEventListener("change", onChange);
      }
      const it = item(TOUR.id), S = stopsOf(TOUR.id), s = S[TOUR.stop], n = TOUR.stop, C = checked(TOUR.id);
      const done = S.every((x, i) => C.has(i));
      bar.hidden = false;
      bar.innerHTML = `<div class="tl-kopf"><span class="tl-titel">${esc(it.title)}</span><button class="tl-zu zu-knopf">×</button></div>` +
        `<div class="tl-stufen">${row(S, n, C)}</div>` +
        `<div class="tl-station">${richHtml(s.title)}</div><div class="tl-text">${richHtml(s.text || "")}</div>` +
        `<div class="tl-nav"><button class="tl-zurueck" data-stop="${n - 1}"${n > 0 ? "" : " disabled"}>‹ Previous</button>` +
        `<span class="tl-zahl">Stop ${n + 1} of ${S.length}</span>` +
        `<button class="tl-weiter" data-stop="${n + 1}"${n < S.length - 1 ? "" : " disabled"}>Next ›</button></div>` +
        `<div class="tl-fortschritt"><label class="tl-ab"><input type="checkbox" data-check="${n}"${C.has(n) ? " checked" : ""}> Done with this stop</label>` +
        `<span class="tl-stand${done ? " fertig" : ""}">${done ? "Path complete ✓" : `${C.size} of ${S.length} stops checked`}</span></div>`;
      // few nodes per stop (decision 2 a): at a stop of the level node, its node and those of its neighbours on the path
      const k = s.level === "node" ? nodeOf(s) : null;
      if (!k) { DIM.draw(null); return; }
      const near = [S[n - 1], S[n + 1]].filter((x) => x && x.level === "node").map(nodeOf).filter(Boolean);
      const trail = S.slice(0, n + 1).filter((x) => x.level === "node").map(nodeOf).filter(Boolean);
      DIM.draw({ keep: [k].concat(near), trail });
    }
    function onClick(ev) {
      if (ev.target.closest(".tl-zu")) { end(); return; }
      const b = ev.target.closest("button[data-stop]");
      if (b && !b.disabled) go(+b.dataset.stop);
    }
    function onChange(ev) {
      const c = ev.target.closest("input[data-check]");
      if (c) check(+c.dataset.check, c.checked);
    }
    return { start, go, end, hashOf, hashParts, fromAddress, state: () => (TOUR ? { id: TOUR.id, stop: TOUR.stop } : null) };
  }
  window.AREA_TOUR = { LEVELS, stopHash, checked, firstOpen, create };
})();
