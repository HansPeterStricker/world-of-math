// The panel "Explore" of areas.html (todo B156; specification reports/2026-11-10 Explore Kollektionen/spec.md, sections 3 to 6
// with the decisions of the user after the sketch; plan plan.md there, tasks K4 to K6). The panel stands at the left at the
// place of the legend; since todo B411 it stands at the right with the card and the panels. Plain (user,
// 11 November 2026, screenshot 69: "keine Thumbnails, kein Erklärtext ("publishes lists"), Lists -> Curated lists, Look it up
// + More to RAUS … Möglichst schlicht und elegant halten"): one section per group of collections.js, in this order of
// collections.js (todo B373; since todo B581 eight): Curated lists, Related areas (two subsections), Most prolific contributors, In depth,
// Prize-winning work (todo B664), Interesting, Most used, Video expositions (Contributions went with todo B596); a section without an entry is not shown. Every section shows all its entries, without "more …"
// (todo B508; user, 17 November 2026: "Kein more mehr in Explore"). Per list its title and one short line; a click on a list shows only
// its members and back. Explanations only in tooltips. No
// numbers in the panel (user, 10 November 2026). The heading of a section is at least as large as the names of the lists,
// with a triangle ► / ▼ before it that folds the section (user, 11 November 2026, screenshot 70: "Überschrift curated lists
// nicht kleiner als Name der Listen. ► fehlt"; the triangle as in the legend, 24 × 24 px). The panel chooses no single node:
// the highlights are one list (todo B482; user, 17 November 2026: "Highlights als Liste, die Knoten werden nicht mehr einzeln
// aufgeführt sondern müssen in der Karte angeklickt werden").
// Related areas (todo B518.10, replacing the list of the coordinator of todo B276): the 15 pairs and 10 triples of areas with the
// largest closeness in zbMATH Open, whatever the number of edges, in the subsections Pairs and Triples (related of
// collections-data.js); one card per group with the names of its areas; a click shows the areas side by side through choose of the multiple selection (area-multi.js, the same state as
// checking them in the legend), a second click ends that view; the card is marked while exactly these areas stand side by
// side. Contributions and Most prolific contributors (todo B360.7; plan reports/B360 2026-11-16 Personen/plan.md, task 10): an entry
// of the kind "person" is no list; a click sets the facet "Person" of the panel "Filters" (setFacet("person", id), address
// &person=) after ending the selection and its card as a list does (todo B420), a second click takes the facet away; the entry is
// marked while the facet has its person (every entry of that person, in both sections). The data: shared_scripts/collections.js and
// collections-data.js.
//   State: EX = { panel, openEntry } (in the address: explore=1, explore=<id>; openEntry a list unfolded); closed (the sections folded; at each load all
//          but "Curated lists", not kept in the browser, not in the address). Which group of related
//          areas is marked follows the state of the multiple selection (multi.state()), not a state of the panel.
//   Transitions (each ends with renderPanel() and api.writeHash(); none is an entry of the history): openPanel, closePanel,
//          unfold, showCollection, toggleList, toggleSection, showAreas (multi.choose or multi.close), togglePerson
//          (setFacet of the root).
//          Choosing a list or a group of related areas ends the selection and its card first (todo B420; user, 16 November 2026:
//          "Wenn eine Info-Karte offen ist und ich wähle etwas in Explore, dann muss die Info-Karte automatisch geschlossen werden
//          und die Ansicht des Explorers übernommen werden"): a list through showList of the root, a group of related areas
//          side by side; their rows of graphs/ACTIONS.md (list:<id>, side-by-side) end selection, card and focus and give them
//          back when the list or the areas are taken away (todo B558).
//          Opening and closing the panel change only its visibility and the address; the map is not drawn again (todo B480).
//   deps: api (writeHash, resetPage: the whole start state, todo B1212), svg, SZ (invalidate), Z, util (esc, richHtml), model (collectionIndex), multi (area-multi.js),
//         showList, setFacet of the root.
//   api: panelState, restorePanel, hashParts, fromAddress, sync, syncButton, openPanel, closePanel, showCollection, showAreas,
//        toggleList.
// Paths (todo B994.3): area-tour.js, which this module creates; its address parts follow those of the panel, and fromAddress
// hands the address to it first. Explore offers no paths (todo B1043; user, 8 December 2026: "Die Paths aus Explore entfernen
// … war nie beauftragt"); they start from the entry page start.html and from an address with tour=.
// Listeners: clicks in the panel and on its button; the panel closes with its × and its button (todo B399: no Escape).
// Loaded after area-tree-view.js and before area-zoom.js, which creates it before the listeners of the toolbar (TBH).
(function () {
  "use strict";
  window.AREA_EXPLORE = { create(deps) {
    const { api, svg, SZ, Z, util, model, multi, setFacets } = (window.AREA_DEPS || ((d) => d))(deps, "area-explore.js");
    const { esc, richHtml } = util;
    const { collectionIndex } = model;
    const C = window.COLLECTIONS || { groups: [], items: [] };
    const host = svg.parentNode;
    // the paths (todo B994.3, area-tour.js): the state of a path is in the address
    // kindOf: the kind of the node of a stop for the shape before its short name (todo B1397, decision 1 a)
    const kindOf = (key) => {
      const x = window.AREA_DATA.get().lookupAny(key), e = x && x.e, l = String(key).charAt(0);
      if (!e) return null;
      return l === "c" ? "concept" : l === "m" ? "method" : l === "y" ? (e.kind === "program" ? "program" : "theory") : e.kind === "conjecture" ? "conjecture" : "theorem";
    };
    const TOUR = window.AREA_TOUR.create({ host, svg, writeHash: () => api.writeHash(), esc, richHtml, item: (id) => collectionIndex().items.get(id), kindOf });

    // ------------------------------------------------------------ state
    const EX = { panel: false, openEntry: null };
    // at every load of the page (also after "Reset") every section is folded (todo B1210; user, 13 December 2026: "Alle Rubriken
    // am Anfang zugeklappt"); folding and unfolding holds until the next load
    const initialClosed = C.groups.map((g) => g.id);
    let closed = new Set(initialClosed);
    // the subsections (Pairs, Triples) folded at each load, unfolded one by one (user, 23 November 2026: "Pairs und Triples
    // aufklappbar, am Anfang zugeklappt"); key "<group>:<sub>"
    const initialClosedSubs = C.groups.flatMap((g) => (g.subs || []).map((s) => g.id + ":" + s.id));
    let closedSubs = new Set(initialClosedSubs);
    // the areas of a group of related areas: prefixes and names from shared_scripts/areas.js
    const AREA_OF = new Map(window.AREA_DATA.get().areas().map((a) => [a.folder, a]));
    const prefixesOf = (it) => (it.areas || []).map((f) => (AREA_OF.get(f) || {}).prefix).filter(Boolean);
    // the group shown side by side: exactly its areas are checked in the multiple selection and stand side by side
    function areasShown(it) {
      const M = multi && multi.state();
      if (!M || M.list !== "areas" || !multi.isOpen()) return false;
      const P = prefixesOf(it);
      return P.length === M.keys.length && P.every((p) => M.keys.includes(p));
    }
    // the list chosen: the facet "Listed in" (todo B558, B591.6)
    const lists = () => (Z.facets.lists ? [Z.facets.lists] : []);

    // ------------------------------------------------------------ drawing (no side effects, R2)
    // a list: title and one short line, no tooltip anywhere in the panel (user, 24 November 2026: "Tooltips der Explore listen
    // entfernen! überflüssig und geschwätzig", "Weniger ist mehr"); chosen only by border and background (user, 11 November
    // 2026: "shown alone weg")
    function listCard(it) {
      const on = lists().includes(it.id), open = EX.openEntry === it.id;
      return `<a href="#" role="button" class="ex-card${on ? " gewaehlt" : ""}${open ? " aufgeklappt" : ""}" data-list="${esc(it.id)}" aria-pressed="${on}">` +
        `<span class="ex-titel">${esc(it.title)}</span>` +
        `<span class="ex-zeile">${richHtml(it.line || "")}</span></a>`;
    }
    // the triangle of a section, the same as in the legend (area-legend.js)
    const tri = (open) => `<svg width="14" height="14" viewBox="0 0 14 14"><path d="${open ? "M1.5 4H12.5L7 11.5Z" : "M4 1.5V12.5L11.5 7Z"}" fill="currentColor"/></svg>`;
    // a group of related areas: the names of its areas and one short line; marked while it stands side by side
    function areasCard(it) {
      const on = areasShown(it), names = (it.areas || []).map((f) => (AREA_OF.get(f) || {}).name || f);
      // the computed groups (todo B518.10) have no line; their section explains them in its grey line
      return `<a href="#" role="button" class="ex-card ex-gebiete${on ? " gewaehlt" : ""}" data-areas="${esc(it.id)}" aria-pressed="${on}">` +
        `<span class="ex-titel">${esc(names.join(" · "))}</span>` +
        (it.line ? `<span class="ex-zeile">${richHtml(it.line)}</span>` : "") + `</a>`;
    }
    // the person of the facet "Person" (area-filters.js), "" without
    const personOn = () => (Z.facets && Z.facets.person) || "";
    // a person (todo B360.7): title and line; marked while the facet "Person" has this person
    function personCard(it) {
      const on = personOn() === it.person;
      return `<a href="#" role="button" class="ex-card ex-person${on ? " gewaehlt" : ""}" data-person="${esc(it.person)}" aria-pressed="${on}">` +
        `<span class="ex-titel">${esc(it.title)}</span>` +
        `<span class="ex-zeile">${richHtml((it.line || "") + (mainlyOf(it.person) ? ", mainly " + mainlyOf(it.person) : ""))}</span></a>`;
    }
    // what a person mainly contributed (mainly of collections-data.js, tests/make-collections.js)
    const mainlyOf = (id) => ((window.COLLECTION_DATA || {}).mainly || {})[id] || "";
    // the entries of a section in the order of collections.js: a list, a group of related areas or a person as a card; other
    // entries are left out
    const CARD = { list: listCard, areas: areasCard, person: personCard };
    // the entries come from collectionIndex: the items of collections.js and the related areas of collections-data.js (todo B518.10)
    // a list with hidden: true is not offered in Explore (collections.js)
    const entriesOf = (g) => [...collectionIndex().items.values()].filter((it) => it.group === g.id && CARD[it.kind] && !it.hidden);
    const pieceOf = (it) => CARD[it.kind](it);
    const piecesHtml = (ps) => ps.join("");
    // a section per group of collections.js with its entries; empty sections are left out; a folded section shows only its heading.
    // A group with subs (Related areas: Pairs, Triples; todo B518.10) shows each subsection with a small heading and its entries
    // a group with hidden: true is not offered (todo B1210: prizes, most used, videos); its lists stay for addresses
    function sectionHtml(g) {
      const es = g.hidden ? [] : entriesOf(g);
      if (!es.length) return "";
      const body = g.subs ? g.subs.map((s) => { const ps = es.filter((it) => it.sub === s.id).map(pieceOf), k = g.id + ":" + s.id, so = !closedSubs.has(k); return ps.length ? `<div class="ex-unter"><button class="ex-auf" data-subtoggle="${esc(k)}">${tri(so)}</button><span>${esc(s.title)}</span></div>` + (so ? piecesHtml(ps) : "") : ""; }).join("")
        : piecesHtml(es.map(pieceOf));
      const open = !closed.has(g.id);
      return `<section class="ex-abschnitt${open ? "" : " zu"}" data-sec="${esc(g.id)}"><div class="ex-skopf">` +
        `<button class="ex-auf" data-toggle="${esc(g.id)}">${tri(open)}</button><span>${esc(g.title)}</span></div>` +
        // the grey line of a section below its heading (line of collections.js; user, 23 November 2026: "Areas with strong ties
        // unter Rubrik! Evt. etwas ausführlicher, ggf. according to MSC co-classification")
        (open && g.line ? `<div class="ex-serkl">${esc(g.line)}</div>` : "") + (open ? body : "") + `</section>`;
    }
    let panelEl = null;
    // the person of the facet when the panel was drawn last (fromAddress draws again when it changed)
    let drawnPerson = "";
    // the inside of the panel from the state; the element itself is created once by ensurePanel
    // A panel that appears or goes takes its place in the stack of the panels and the card (PANEL_UI.restack of area-filters.js,
    // todo B502): only now is it visible, so its place is set here and not before (it lay below an open card)
    function renderPanel() {
      if (!panelEl) return;
      const was = panelEl.hidden;
      panelEl.hidden = !EX.panel;
      if (was !== panelEl.hidden) window.PANEL_UI.restack();
      if (!EX.panel) return;
      drawnPerson = personOn();
      const scroll =panelEl.querySelector(".ex-inhalt") ? panelEl.querySelector(".ex-inhalt").scrollTop : 0;
      panelEl.innerHTML = `<div class="ex-kopf schwebe-kopf"><span>Explore</span>${window.PANEL_UI.minButton(panelEl)}<button class="ex-zu zu-knopf">×</button></div>` +
        `<div class="ex-inhalt">${(C.groups || []).map(sectionHtml).join("")}</div>`;
      panelEl.querySelector(".ex-inhalt").scrollTop = scroll;
    }
    function ensurePanel() {
      if (panelEl) return;
      panelEl = document.createElement("aside");
      panelEl.className = "explore-panel schwebe-karte";
      panelEl.hidden = true;
      host.appendChild(panelEl);
      panelEl.addEventListener("click", onPanelClick);
    }
    // the open collection made visible in the panel (after drawing)
    function scrollToEntry() {
      const x = EX.openEntry && panelEl && panelEl.querySelector(`[data-list="${EX.openEntry}"]`);
      if (x) x.scrollIntoView({ block: "nearest" });
    }

    // ------------------------------------------------------------ transitions
    function after() { renderPanel(); api.writeHash(); }
    // the panel and the class of the box of the picture (the legend invisible, the free picture beside the panel)
    function showState() {
      ensurePanel();
      host.classList.toggle("ex-offen", EX.panel);
      SZ.invalidate();
      syncButton();
    }
    // EX.panel = true
    // The panel opened or called last lies on top of the card, "Filters" and the panel of the tabs (todo B453; user, 16 November 2026:
    // "Explore nach Filter soll sich drüber legen"; todo B502, user, 17 November 2026: "Neue Explore-Aufrufe legen sich imme rnoch
    // unter eine Offene Info-Karte. Muss aber DARÜBER sein"): front after the panel is visible (renderPanel), also when it was
    // open already (a list shown from the card or a chip)
    function openPanel() {
      if (!EX.panel) { EX.panel = true; showState(); after(); }
      window.PANEL_UI.front(panelEl);
    }
    // EX.panel = false, EX.openEntry = null
    // true when the panel was open (a step of ESCAPE_STEPS of area-zoom.js; todo B341, finding R8)
    function closePanel() { if (!EX.panel) return false; EX.panel = false; EX.openEntry = null; showState(); after(); return true; }
    // EX.openEntry: the collection unfolded (marked and scrolled into view); the same id again folds it
    function unfold(id) {
      const it = collectionIndex().items.get(id);
      EX.openEntry = EX.openEntry === id || !it ? null : id;
      // the section of the collection opens
      if (EX.openEntry) revealEntry(it);
      after();
      scrollToEntry();
    }
    // one section unfolded at a time (user, 23 November 2026: "Aufklappen einer Rubrik in Explore schliesst alle anderen"):
    // unfolding a section folds all others
    const groupIds = () => ((window.COLLECTIONS || {}).groups || []).map((g) => g.id);
    function unfoldOnly(id) { groupIds().forEach((g) => { if (g !== id) closed.add(g); }); closed.delete(id); }
    // closed: the section of an entry unfolded, the others folded (todo B373)
    function revealEntry(it) { unfoldOnly(it.group); }
    // EX.panel, EX.openEntry: the panel open with this collection unfolded
    function showCollection(id) { openPanel(); if (EX.openEntry !== id) unfold(id); }
    // closed: a section folded, or unfolded alone
    function toggleSection(id) { if (closed.has(id)) unfoldOnly(id); else closed.add(id); after(); }
    // the multiple selection through multi.choose: the areas of the group side by side, as if checked in the legend (R1, R3);
    // a second click on the group shown ends the view side by side (multi.close, with its way back); the panel stays open
    function showAreas(id) {
      const it = collectionIndex().items.get(id);
      if (!it || it.kind !== "areas" || !multi) return;
      // selection and card end by the row side-by-side of graphs/ACTIONS.md and come back when the areas close (todo B558)
      if (areasShown(it)) multi.close(); else multi.choose("areas", null, prefixesOf(it));
      after();
    }
    // In Explore, a person and a curated list replace each other in one transition (B765.4.2).
    // A second click on the list chosen closes it and shows the whole start state as "Reset": settings, panels, legend, view
    // (todo B1212; user, 13 December 2026: "Explore-Panel soll beim Schließen auch zugehen", "Auch die Legende soll zugehen: der
    // KOMPLETTE Startzustand!!!")
    function toggleList(id) {
      const off = lists().includes(id);
      setFacets(off ? { lists: "" } : { lists: id, person: "" });
      if (off) api.resetPage();
    }
    function togglePerson(id) {
      const off = personOn() === id;
      setFacets(off ? { person: "" } : { person: id, lists: "" });
      after();
      if (off) api.resetPage();
    }

    // ------------------------------------------------------------ access
    const panelState = () => ({ panel: EX.panel, openEntry: EX.openEntry });
    const folds = () => ({ closed: [...closed], subs: [...closedSubs] });
    function restoreFolds(saved) {
      closed = new Set(saved ? saved.closed : initialClosed);
      closedSubs = new Set(saved ? saved.subs : initialClosedSubs);
      renderPanel();
    }
    function restorePanel(s) {
      EX.panel = !!(s && s.panel); EX.openEntry = EX.panel && s.openEntry ? s.openEntry : null;
      showState(); after();
    }
    const hashParts = () => (EX.panel ? ["explore=" + (EX.openEntry || "1")] : []).concat(TOUR.hashParts());
    // the address: explore=1 or explore=<id>; an unknown id counts as 1
    function fromAddress(q) {
      TOUR.fromAddress(q);
      const v = q.get("explore"), panel = !!v, entry = panel && collectionIndex().items.has(v) && !collectionIndex().items.get(v).hidden ? v : null;
      if (panel === EX.panel && entry === EX.openEntry && panelEl) { if (drawnPerson !== personOn()) renderPanel(); return; }
      EX.panel = panel; EX.openEntry = entry;
      if (entry) revealEntry(collectionIndex().items.get(entry));
      showState(); renderPanel(); scrollToEntry();
    }
    // after a change of the facets "Listed in" and "Person" (setFacet of the root) or of the multiple selection:
    // the cards of the lists, of the persons and of the related areas
    function sync() { renderPanel(); }
    // the button "Explore" with its compass in row 2 of the toolbar, before "Filters" (todo B411; user, 16 November 2026: "Ich sehe
    // genug Platz für den Explore-Knopf einfach neben Filters"); afterControls of area-zoom.js calls this after every redraw of
    // the toolbar, so the button is put back there; without that row it stays in the title row
    function syncButton() {
      const h1 = document.querySelector("header.leiste h1");
      let b = document.getElementById("c-explore");
      if (!b && h1) {
        b = document.createElement("button");
        b.id = "c-explore"; b.className = "typ-knopf explore-knopf"; b.innerHTML = '<span class="knopf-text">Explore</span>' + window.TOOLBAR_ICONS.compass;
        h1.appendChild(b);
        b.addEventListener("click", openPanel);
      }
      if (!b) return;
      // the button "Timeline" (area-timeline.js) stands before "Explore": Explore goes right after it, else first (todo B619; user,
      // 22 November 2026: "Timeline und Explore wechseln position, wenn Explore gewählt wird")
      const fw = document.querySelector("header.leiste .filter-wahl");
      const tl = document.getElementById("c-timeline"), afterTl = !!(fw && tl && tl.parentElement === fw);
      if (fw && (afterTl ? b.previousElementSibling !== tl || b.parentElement !== fw : fw.firstElementChild !== b)) fw.insertBefore(b, afterTl ? tl.nextSibling : fw.firstChild);
      b.classList.toggle("an", !!EX.panel);
    }

    // ------------------------------------------------------------ listeners
    function onPanelClick(ev) {
      // the cards are links with the address of their target (todo B996): a plain click runs the transition, not the link
      if (ev.target.closest("a.ex-card")) ev.preventDefault();
      if (ev.target.closest(".ex-zu")) { closePanel(); return; }
      const st = ev.target.closest("[data-subtoggle]");
      if (st) { const k = st.dataset.subtoggle; if (closedSubs.has(k)) closedSubs.delete(k); else closedSubs.add(k); after(); return; }
      const sk = ev.target.closest("[data-toggle]");
      if (sk) { toggleSection(sk.dataset.toggle); return; }
      const ar = ev.target.closest("[data-areas]");
      if (ar) { showAreas(ar.dataset.areas); return; }
      const pe = ev.target.closest("[data-person]");
      if (pe) { togglePerson(pe.dataset.person); return; }
      const lc = ev.target.closest("[data-list]");
      if (lc) toggleList(lc.dataset.list);
    }
    // the address of the target of a card, for "Open link in new tab" (todo B996, area-new-tab.js): a list, a person or a group
    // of related areas chosen as toggleList, togglePerson and showAreas choose them (ending selection, card, window and focus,
    // rows list:<id> and side-by-side of graphs/ACTIONS.md), or taken away when shown
    if (window.AREA_NEW_TAB) window.AREA_NEW_TAB.register((a) => {
      if (!panelEl || !panelEl.contains(a)) return null;
      const K = window.AREA_GRAPH_ADDRESS.KEYS, ends = K.selection.concat(K.card, K.window, K.focus), d = a.dataset;
      if (d.list) return lists().includes(d.list) ? { drop: ["lists"], parts: [] } : { drop: ends.concat("person"), parts: ["lists=" + d.list] };
      if (d.person) return personOn() === d.person ? { drop: ["person"], parts: [] } : { drop: ends.concat("lists"), parts: ["person=" + d.person] };
      if (d.areas) { const it = collectionIndex().items.get(d.areas); return !it ? null : areasShown(it) ? { drop: ["multi"], parts: [] } : { drop: ends, parts: multi.hashOf("areas", prefixesOf(it)) }; }
      return null;
    });
    // whether a group of Related areas stands side by side (the fact related of graphs/ACTIONS.md, todo B641)
    const relatedShown = () => [...collectionIndex().items.values()].some((it) => it.kind === "areas" && areasShown(it));
    return { panelState, restorePanel, folds, restoreFolds, hashParts, fromAddress, sync, syncButton, openPanel, closePanel, showCollection, showAreas, toggleList, relatedShown, tour: TOUR };
  } };
})();
