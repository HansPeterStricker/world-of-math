// The collections of areas.html, written by hand (todo B156; specification reports/2026-11-10 Explore Kollektionen/spec.md,
// section 1; texts from the sketch skizzen/explore-panel.js, accepted by the user on 10 November 2026). The members of the
// lists stand in collections-data.js (written by tests/make-collections.js); checked by tests/check-collections.js. The members
// of the published lists (origin "published") are the nodes with the tag of the list, field tags of concepts, theorems,
// proofs, methods, theories and programs (todo B591.5; graphs/DATENMODELL.md 2.6); tests/sync-listed.js writes the tags from
// the work lists, the tag highlights is set by hand. The members of the computed lists come from the rules of
// tests/collection-rules.js.
//
//   version   1
//   groups    the sections of the panel "Explore" that show collections, in this order: { id, title, help, line? (a grey line below the heading) }; at most seven
//             (todo B373; an eighth only with the consent of the user, given for the eight sections of todo B581 on
//             21 November 2026); a section without an entry is not shown. Optional subs: [{ id, title }], the subsections of a
//             section, whose entries name one of them in sub (related areas, todo B518.10)
//   items     one object per collection:
//     id        fixed id, lower case letters, digits and hyphens; stands in the address (lists=, explore=)
//     kind      "list" (a list; filters the map when chosen), "areas" (closely related areas, todo B276), "tour" (a path, todo B994.3:
//               a click starts it; glossary "Pfad") or "person" (the
//               work of one person, todo B360.7: a click sets the facet "Person" of the panel "Filters", a second click takes it
//               away; no members, never a list in lists= and never a pill under "► Tags" of a card)
//     stops     kind "tour" only (todo B994.3; specification reports/2026-11-10 Explore Kollektionen/spec.md, 1.6, with the level
//               of B994): the stops of the path in their order, [{ short, title, text, level, state, strand?, claimed? }]: short
//               the name of the stop in the row of the bar, one to three words (todo B1397, decision 1 a; the shape of the kind of
//               its node stands before it); title English and short; strand optional, the strand of a path in several strands
//               (the title of the group of stops in the row); claimed optional, true from the first stop with only claimed
//               material on (the row marks the boundary, todo B1397, B1400); text
//               English, two to four sentences, what one sees there and what is surprising about it, HTML only for <sub>, <sup>,
//               <i>; level one of LEVELS of shared_scripts/area-tour.js (world map, area, node, Lean, proof graph, section, step,
//               list, relation); state the state of the page as an object with the names of the parameters of the address
//               (graphs/SPEC-areas.md 6.13: show, focus, node, lean, theorem, proofs, rec, sections, step, explore, lists,
//               analogy, pair …; values unencoded, node as "t|<prefix>:<id>"). AREA_TOUR.stopHash makes the address of it;
//               the page reaches it on the one path of every address (R1). A path changes nothing the reader could not set.
//     group     the section of the panel (paths, curated, related, prolific, in-depth, prizes, interesting, most-used, expositions)
//     title     English, at most about 40 characters
//     short     lists only: the short name in the row "In: …" of the info card
//     tag       published lists only: the readable name of the tag on its pill under "► Tags" of the info card (todo B652);
//               the value of the tag follows it (the number, the years, the blueprints, the tag of each part)
//               What a list sets while it is chosen (the groups of entities, the levels, facets, the view) stands in its row
//               list:<id> of graphs/ACTIONS.md (todo B558, B591.6); taking it away puts back each value the hand has not changed
//     filterOnly lists only, optional: the list is a preset of the filters without members of its own (todo B512; user,
//               17 November 2026: "Warum kann ich den Filter, der hinter der Liste steht nicht ändern?"): its row of
//               graphs/ACTIONS.md sets the filters, which stay changeable while the list is chosen; the list itself lets every
//               node pass, has no field members and is never a tag of a node
//     line      lists and persons: one short line under the title in the panel "Explore" (user, 11 November 2026: "Möglichst
//               schlicht"); the text stands in the tooltip (at a person the line)
//     text      lists only: English, one or two sentences, never cut with "…"; HTML only for <sub>, <sup>, <i>; the tooltip
//     origin    lists only (todo B373): "published" (a list published elsewhere, with source) or "computed" (made from the data by
//               a rule of tests/collection-rules.js, with rule and without source)
//     source    published lists only: { work, url?, loc? }, work a key of references.js, url only when more exact than the
//               address of the work (todo B639, F7; rules in FORMAL_AI.sourceProblems)
//     foundBy   instead of source at a list the project chose itself: an internal note, no source, shown nowhere (B639, Q3)
//     rule      computed lists only: the rule in one English sentence (the tooltip text repeats it)
//     person    kind "person" only: the id of a person in shared_scripts/persons.js (todo B360.7); the value of the facet
//               "Person" (&person=) the entry sets. In the group contributions the title is "by <short>" and the line the full
//               name of the register; in the group prolific the title is the full name, and the entries are the ten persons
//               with the most nodes and, at a tie on the tenth place, every tied person (PERSON_ROLES.index; a proof counts as
//               its statement; rule topPersons of tests/collection-rules.js, checked by make-collections.js)
//     members   lists without preset only: "data" (the members stand in COLLECTION_DATA.members[id]) or a list of keys
//     ref       selections only: the key of the entity (t|<prefix>:<id> theorem, c|<prefix>:<id> concept); a click on the title in
//               the panel shows it on the map as a hit of the search does (revealNode), with its card
//     central   lists only, optional (todo B610.8; user, 25 November 2026: "Explore für Pi und RH: für den zentralen Knoten
//               die Kanten zu den anderen automatisch zeigen"): the keys of the central nodes of the list, members of it. While
//               the list is chosen, a kind of edges switched on draws on the map only the edges between a central node and the other
//               members (centralEdges of area-model.js), with arrow heads where the kind has them; its row list:<id> of
//               graphs/ACTIONS.md switches on the kind of edges. A computed list with central takes its
//               members by the rule centralUsers of tests/collection-rules.js
//     sub       optional: the subsection of the group (field subs of the group) the entry stands in
//     parts     lists only, optional (todo B610.4; plan reports/B610 2026-11-23 Bedingte Saetze/plan.md, section 8; glossary
//               "Gruppe (einer Liste)"): the groups of the list, [{ id, tag?, title, line? }] (tag: the short name in the pill of the tag, todo B652), ids unique, of the form [a-z0-9-]+; at
//               riemann-hypotheses exactly the values of the tag assumes-rh in their order (rh, grh, erh, artin, grand). The
//               members per group follow with todo B610.5.7
//     areas     kind "areas" only: two or three folders of shared_scripts/areas.js; a click on the entry in the panel shows these
//               areas side by side (the same transition as checking them in the legend with "Select several"), a second click
//               ends that view. The title is made from the names of the areas; line says in a few words what joins them. Only
//               the first five entries of the section are shown, the others under "more" (user, 13 November 2026: "Nur die
//               ersten fünf anzeigen, die anderen unter more...")
//   elsewhere reference works of the info card: { id, name, text, url, for }; url is a search address with the placeholder {q}
//             (the name of the node) or null (then not shown); for: where the link stands: "theorem" and "concept" in the
//             section "See also" of the card, "proof" in the section "Formalizations" of every proof of a theorem (todo B380;
//             user, 15 November 2026: "Hier aber nur Wikipedia, Wolfram, PlanetMath. ProofWiki und Lean/Mathlib hier NICHT.
//             Diese Links kommen zu den Beweisen")
// Keys of entities as on the page and in the address: t|<prefix>:<id> (theorem), c|… (concept), m|… (method), and for proofs
// p|<prefix>:<theorem id>/<slug> (spec 1.3).
window.COLLECTIONS = {
  version: 1,
  groups: [
    // the paths first (todo B994.3; user, 7 December 2026: "B994 wie empfohlen umsetzen", with it the section "Paths" of answer 6 a;
    // the ninth section, its place first decided by the coordinator, folded at the first load like every section, todo B1210)
    { id: "paths", title: "Paths", line: "Guided paths from the whole map down to a single proof step", help: "Paths written by hand: a sequence of stops from the whole map down to a statement, its formal proof in Lean, its proof graph and a single step. A click starts the path; the bar at the bottom leads from stop to stop." },
    // the lists in four sections (todo B581; user, 20 November 2026: "Explore Listen gliedern: Curated lists: Wikipedia's list /
    // Wikipedia's glossaries / Proofs from the Book / Formalizing 100 Theorems // 1000+ formalized theorems (JETZT DOCH!) //
    // Danach thematisch (KI-related, Interesting, ....)"; sections and order chosen on 21 November 2026, proposal A, with it the
    // consent to an eighth section): the published lists, then the lists by theme; within a section in the order of items
    // order of the sections and the section "In depth" instead of "Formalization and AI" (user, 22 November 2026: "Formalization
    // and AI streichen", "Most prolific an zweite Stelle // An dritter: In depth mit Statements with original proofs, Statements
    // with proof graphs, Statements with formalizations")
    { id: "curated", title: "Curated lists", line: "Lists published and maintained by others. (Not fully covered here)", help: "Lists published by others. A click on a list shows only its members on the map; a second click shows all again." },
    // the second section, only the landmarks RH, GRH and π (todo B1210; user, 13 December 2026: "Interesting als zweite rubrik, aber
    // nur mit den letzten drei Einträgen, die ersten fünf -> In depth")
    { id: "interesting", title: "Interesting" },
    // persons: the ten persons with the most nodes (todo B471); the section "Contributions" with twenty persons chosen by hand
    // (todo B360.7) went with todo B596 (user, 21 November 2026: "Contributors zugunsten most prolific entfernen")
    { id: "prolific", title: "Most prolific contributors", line: "The ten persons who contributed the most, more at a tie: defined concepts, stated and proved statements, invented methods, and established theories", help: "The ten persons (more at a tie on the tenth place) with the most concepts, statements, proofs, methods and theories in the data; statements count for who stated them, proofs for who proved them. A click shows the work of one person; a second click shows all again." },
    // "In depth" renamed "Go deeper" (todo B1210; user, 13 December 2026: "In depth umbenennen in Go deeper")
    // without its first four lists (original proofs, proof graphs, formalized statements, formalized proofs), which stay for
    // addresses and as filters (todo B1211; user, 13 December 2026: "DIe ersten vier Go deeper EInträge raus")
    { id: "in-depth", title: "Go deeper", line: "Proofs by AI, long waits for a proof, easy statements with hard proofs, and Lean blueprints", help: "Statements for which the map shows more than the statement: a link to the original paper of a proof, a proof graph derived from a written proof, or a formalization in a proof assistant. Selected from the data by a rule. A click shows only them; a second click shows all again." },
    // the last section, "Strongly related areas" (todo B1210; user, 13 December 2026: "am Ende Related areas (-> Strongly related areas)")
    // related areas by the closeness alone, in two subsections (todo B518.10; user, 21 November 2026: "Zwei unterrubriken: Paare
    // und Triple (die jeweils besonders stark benachbart sind, unabhängig von räumlichem Abstand auf karte"; "B518.10 ist
    // unabhängig von Zahl der Kanten"); the entries stand in related of collections-data.js
    { id: "related", title: "Strongly related areas", line: "Areas whose papers often share MSC classes", subs: [{ id: "pairs", title: "Pairs" }, { id: "triples", title: "Triples" }],
      help: "The pairs and triples of areas whose papers in zbMATH Open most often carry classes of both or all three areas, compared with chance, wherever they lie on the map. A click shows them side by side; a second click ends that view." },
    // the work named in the citations of prizes (todo B664; user, 23 November 2026: "Neue Explore-Rubrik: "Preisgekröntes",
    // beginnend mit Fields und Abel"); further prizes follow with todo B663
    // not offered in Explore (todo B1210; user, 13 December 2026: "Wir nehmen aus Explore raus: Prize-winning und Video und most
    // used"); their lists stay for addresses with lists= and as the filters "Prize" and "Explained in a video" (todo B1081)
    { id: "prizes", hidden: true, title: "Prize-winning work", line: "Theorems and theories named in the citations of major prizes", help: "The work that the citations of major prizes of mathematics name; the prizes honour people, not theorems. A click on a list shows only its members on the map; a second click shows all again." },
    { id: "most-used", hidden: true, title: "Most used", line: "The theorems, concepts and methods used most often in the data", help: "The theorems, concepts and methods used most often in the data. A click shows only them; a second click shows all again." },
    { id: "expositions", hidden: true, title: "Video expositions", line: "Theorems, concepts, methods and theories explained in videos on the web, all together or by channel", help: "Theorems, concepts, methods and theories explained on the web in videos (and some animations or interactive pages), all together or by channel (todo B417). A click shows only them; a second click shows all again." },
  ],
  items: [
    // the three curated paths (todo B994.4; user, 7 December 2026: paths P1, P2 and P5 of reports/B994 2026-12-07 Pfade vom
    // Einstieg/brainstorming.md, section 3 V1); the stops are checked by tests/check-tour-stops.js
    { id: "infinitely-many-primes", kind: "tour", group: "paths", title: "Infinitely many primes", line: "From Euclid's theorem to the key step of the prime number theorem",
      stops: [
        { short: "The map", title: "The map of mathematics", level: "world map", state: { show: "statements" },
          text: "Each dot on the world map is a statement, a theorem or a conjecture, placed in the area of mathematics it belongs to. This path starts with the whole map and ends at a single step of a proof about prime numbers." },
        { short: "Number theory", title: "Elementary number theory", level: "area", state: { show: "statements", focus: "elementary-number-theory" },
          text: "The area of the integers and their divisibility: primes, congruences, greatest common divisors. Many of its statements can be explained to a schoolchild; some of them took centuries to prove, and others are still open." },
        { short: "Infinitude of primes", title: "Infinitude of primes", level: "node", state: { show: "statements", node: "t|ent:infinitely-many-primes" },
          text: "Euclid's theorem: there are infinitely many primes. The card lists seven proofs, from Euclid's prime factor of n! + 1 to Furstenberg's topology on the integers. Why does one statement have so many proofs? Each of them shows a different reason why the primes cannot run out." },
        { short: "In Lean", title: "Its statement in Lean", level: "Lean", state: { show: "statements", node: "t|ent:infinitely-many-primes", lean: "1" },
          text: "The same theorem as Mathlib states it in Lean 4: for every natural number n there is a prime p with n ≤ p. “Infinitely many” has become “beyond every bound”, a form a machine can check, and Mathlib contains a complete proof of it." },
        { short: "Euler's proof", title: "Euler's proof as a graph", level: "proof graph", state: { theorem: "ent:infinitely-many-primes", proofs: "ent:infinitely-many-primes:2", rec: "B" },
          text: "Euler's proof of 1737, read from a written text, in three steps. The product of 1/(1 − 1/p) over all primes equals the harmonic series, which diverges; finitely many primes would give a finite product. The core step, marked red, multiplies out the factors of all primes: unique prime factorization becomes an identity of analysis." },
        { short: "Prime number theorem", title: "Prime number theorem", level: "node", state: { show: "statements", node: "t|ar:prime-number-theorem" },
          text: "Euclid's theorem says that the primes never run out; the prime number theorem says how many there are: π(x), the number of primes up to x, is asymptotic to x/log x. Gauss and Legendre guessed it from tables of primes, and Hadamard and de La Vallée Poussin proved it in 1896 with the zeta function. The card lists five proofs." },
        { short: "Key step", title: "The key step of the elementary proof", level: "step", state: { theorem: "ar:prime-number-theorem", proofs: "ar:prime-number-theorem:4", rec: "B", step: "3" },
          text: "In 1949 Selberg and Erdős proved the theorem without complex analysis, which many experts had thought unlikely. In the graph read from Erdős's paper the core step, marked red, shows that θ(x/p) behaves as expected for almost all primes p, where θ(x) is the sum of log p over the primes p ≤ x. Before it Selberg's formula gives only averages over the primes; after it the rest is a choice of good primes and of intervals of bad primes." },
      ] },
    { id: "fermat-to-wiles", kind: "tour", group: "paths", title: "From Fermat's margin to Wiles", line: "Fermat's Last Theorem and the modularity behind its proof",
      stops: [
        { short: "The map", title: "The map of mathematics", level: "world map", state: { show: "statements" },
          text: "Fermat's Last Theorem is a statement about whole numbers, but its proof runs through elliptic curves, modular forms and Galois representations. This path follows it from the whole map into its proof graph, down to one step of Taylor and Wiles." },
        { short: "Diophantine", title: "Diophantine number theory", level: "area", state: { show: "statements", focus: "diophantine-number-theory" },
          text: "The area of equations to be solved in whole or rational numbers. Its statements are often short, while their proofs can reach far into algebraic geometry and the theory of modular forms." },
        { short: "Fermat", title: "Fermat's Last Theorem", level: "node", state: { show: "statements", node: "t|dio:fermat-last-theorem" },
          text: "For n ≥ 3 there are no positive integers a, b, c with a<sup>n</sup> + b<sup>n</sup> = c<sup>n</sup>. Fermat noted it in the margin of his copy of Diophantus, with a proof that the margin was too small to hold; the first proof came from Wiles, with Taylor, in 1994. The card shows that it is built on the modularity of semistable elliptic curves, a statement that seems to have nothing to do with the equation." },
        { short: "Proof graph", title: "The proof as a graph of sections", level: "proof graph", state: { theorem: "dio:fermat-last-theorem", rec: "B" },
          text: "The proof graph read from the survey of Darmon, Diamond and Taylor has about a hundred steps and opens with one box per section: deformations of Galois representations, Hecke algebras, Wiles' numerical criterion, the Taylor–Wiles theorem, the modularity lifting theorem. The last section has only three steps: a solution would give the Frey curve, whose level can be lowered to 2, and there is no modular form of weight 2 and level 2." },
        { short: "Modularity lifting", title: "Modularity lifting", level: "section", state: { theorem: "dio:fermat-last-theorem", rec: "B", sections: "Modularity lifting theorem" },
          text: "The section that proves modularity: a Galois representation of the right type whose reduction mod ℓ is modular comes from a modular form. Its steps, grouped by the sections of the text, compare the universal deformation ring R with the Hecke algebra T; the last one identifies the representation with that of a newform through R = T. This is the bridge from elliptic curves to modular forms." },
        { short: "Patching", title: "Patching Hecke algebras", level: "step", state: { theorem: "dio:fermat-last-theorem", rec: "B", sections: "Taylor–Wiles theorem: minimal Hecke algebras are complete intersections|5.10 J-structures", step: "69" },
          text: "The step of Taylor and Wiles that closed the gap in Wiles' first argument of 1993: choose sets Q<sub>n</sub> of auxiliary primes q ≡ 1 mod ℓ<sup>n</sup> and patch the Hecke algebras T<sub>Q<sub>n</sub></sub> together in the limit. It shows that R<sub>∅</sub> → T<sub>∅</sub> is an isomorphism of complete intersections in the minimal case, the case the modularity lifting theorem starts from." },
      ] },
    // the two paths for Andreas Holmström (todo B1397; user, 19 December 2026: "B1397 wie empfohlen", decision 4 a): the path
    // from Leibniz's series to the Riemann hypotheses takes the place of the path "The Riemann hypothesis" (riemann-hypotheses-path),
    // whose stops on the analogue over finite fields went into it; the path to arithmetic tensor geometry follows the derivation
    // graph of todo B1400 in two strands (field strand) and marks the claimed material (field claimed)
    { id: "l-functions-path", kind: "tour", group: "paths", title: "From Leibniz's series to the Riemann hypotheses", line: "How special values and zeros of L-functions became a centre of number theory",
      stops: [
        { short: "Leibniz", title: "Leibniz formula for π", level: "node", state: { show: "concepts,statements,conjectures,theories", node: "t|ana:leibniz-pi-series" },
          text: "1 − 1/3 + 1/5 − 1/7 + … = π/4. Read today, this is the first special value of an L-function: the L-function of the character modulo 4 at s = 1. The path starts here and ends with conjectures about L-functions of every kind." },
        { short: "Basel", title: "Basel problem", level: "node", state: { show: "concepts,statements,conjectures,theories", node: "t|ana:basel-problem" },
          text: "The sum of the reciprocals of the squares is π²/6; Euler found it in 1734. It is the value at s = 2 of the zeta function ζ(s) = 1 + 1/2<sup>s</sup> + 1/3<sup>s</sup> + …, which Euler studied for real s." },
        { short: "Euler product", title: "Euler product of the zeta function", level: "node", state: { show: "concepts,statements,conjectures,theories", node: "t|ar:euler-product-zeta" },
          text: "In 1737 Euler wrote ζ(s) as a product over all primes p of 1/(1 − p<sup>−s</sup>). Unique prime factorization becomes an identity of analysis, and from then on the zeta function carries information about the primes." },
        { short: "Functional equation", title: "Analytic continuation and functional equation of ζ", level: "node", state: { show: "concepts,statements,conjectures,theories", node: "t|ar:zeta-functional-equation" },
          text: "In 1859 Riemann extended ζ to all complex s except s = 1 and found a symmetry between s and 1 − s. Its nontrivial zeros lie in the strip 0 < Re s < 1, symmetric about the line Re s = 1/2." },
        { short: "Riemann hypothesis", title: "Riemann hypothesis", level: "node", state: { show: "concepts,statements,conjectures,theories", node: "t|ar:riemann-hypothesis" },
          text: "Every nontrivial zero of ζ has real part 1/2. By von Koch it is equivalent to π(x), the number of primes up to x, differing from li(x) by at most about √x log x. The card shows the state of its claimed proof." },
        { short: "Dirichlet, GRH", title: "Dirichlet L-functions and the generalized Riemann hypothesis", level: "node", state: { show: "concepts,statements,conjectures,theories", node: "t|ar:generalized-riemann-hypothesis" },
          text: "Replacing 1/n<sup>s</sup> by χ(n)/n<sup>s</sup> with a Dirichlet character χ gives L(s, χ); Leibniz's series is L(1, χ) for the character modulo 4. Dirichlet used these functions in 1837 to show that every arithmetic progression a, a + q, a + 2q, … with gcd(a, q) = 1 contains infinitely many primes. The generalized Riemann hypothesis says that their nontrivial zeros, too, have real part 1/2." },
        { short: "Hasse", title: "Hasse's theorem on elliptic curves over finite fields", level: "node", state: { show: "concepts,statements,conjectures,theories", node: "t|ar:hasse-bound" },
          text: "For an elliptic curve over the field with q elements, the number of points differs from q + 1 by at most 2√q (Hasse, 1933). This is the Riemann hypothesis for the zeta function of the curve, the first case in which an analogue was proved." },
        { short: "Weil, Deligne", title: "Weil conjectures", level: "node", state: { show: "concepts,statements,conjectures,theories", node: "t|ag:weil-conjectures" },
          text: "Weil conjectured in 1949 that the zeta function of a smooth projective variety over a finite field is rational, satisfies a functional equation and has its zeros where the Riemann hypothesis predicts. Dwork proved rationality in 1960, Grothendieck built étale cohomology for the rest, and Deligne proved the analogue of the Riemann hypothesis in 1974." },
        { short: "Modularity", title: "Modularity theorem", level: "node", state: { show: "concepts,statements,conjectures,theories", node: "t|ar:modularity-theorem" },
          text: "The L-function of an elliptic curve over ℚ, built from its numbers of points modulo every prime, is the L-function of a modular form (Wiles, Taylor–Wiles, Breuil–Conrad–Diamond–Taylor, 2001). Only through this is it known to extend to the whole complex plane." },
        { short: "Langlands", title: "Langlands reciprocity conjecture", level: "node", state: { show: "concepts,statements,conjectures,theories", node: "t|ant:langlands-reciprocity-conjecture" },
          text: "From 1967 Langlands conjectured that every L-function of arithmetic origin is the L-function of an automorphic form. Modularity of elliptic curves is one case; class field theory, with the L-functions of Dirichlet and Hecke, is the case of GL<sub>1</sub>." },
        { short: "BSD", title: "Birch and Swinnerton-Dyer conjecture", level: "node", state: { show: "concepts,statements,conjectures,theories", node: "t|ar:bsd-conjecture" },
          text: "Birch and Swinnerton-Dyer conjectured in the 1960s that the rank of the group of rational points of an elliptic curve equals the order of vanishing of its L-function at s = 1. The path ends where it began: with an L-function at s = 1." },
      ] },
    { id: "arithmetic-tensor-geometry-path", kind: "tour", group: "paths", title: "Arithmetic tensor geometry", line: "Two strands, tensors and number theory, meet in a claimed new theory; then what is claimed from it",
      stops: [
        { short: "Strassen 1969", title: "Strassen's algorithm", level: "node", strand: "Tensors", state: { show: "concepts,statements,conjectures,theories", node: "t|cc:strassen-algorithm" },
          text: "In 1969 Strassen multiplied two 2 × 2 matrices with 7 multiplications instead of 8. Applied recursively, this multiplies n × n matrices in about n<sup>2.81</sup> steps instead of n<sup>3</sup>. How few multiplications suffice became a question about tensors." },
        { short: "Tensor rank", title: "Tensor rank", level: "node", strand: "Tensors", state: { show: "concepts,statements,conjectures,theories", node: "c|la:tensor-rank" },
          text: "The tensor rank of T in U ⊗ V ⊗ W is the least number of pure tensors u ⊗ v ⊗ w whose sum is T. For matrices it is the usual rank; the exponent of matrix multiplication is determined by the tensor rank of the matrix multiplication tensor." },
        { short: "Asymptotic spectrum", title: "Theory of asymptotic spectra of tensors", level: "node", strand: "Tensors", state: { show: "concepts,statements,conjectures,theories", node: "y|la:asymptotic-spectrum-theory" },
          text: "Strassen asked when a power of one tensor restricts to a power of another, up to a sublinear loss. His spectral theorem reduces this to the asymptotic spectrum: the monotone, multiplicative and additive real functions on tensors." },
        { short: "Ostrowski", title: "Ostrowski's theorem", level: "node", strand: "Number theory", state: { show: "concepts,statements,conjectures,theories", node: "t|ant:ostrowski-theorem" },
          text: "Every nontrivial absolute value on ℚ is equivalent to the usual one or to a p-adic one |x|<sub>p</sub>, which measures how often p divides x (Ostrowski, 1916). Each prime is as much a place of ℚ as the real line." },
        { short: "Product formula", title: "Product formula", level: "node", strand: "Number theory", state: { show: "concepts,statements,conjectures,theories", node: "t|ant:product-formula" },
          text: "For every nonzero rational number x, the usual absolute value |x| times all the p-adic values |x|<sub>p</sub> is 1: the primes and the real line balance each other. The same holds in every number field over all its places, with normalized absolute values." },
        { short: "Places", title: "Places of a number field", level: "node", strand: "Number theory", state: { show: "concepts,statements,conjectures,theories", node: "c|ant:place" },
          text: "A place of a number field is a class of absolute values, archimedean or p-adic; completing at a place gives the real or complex numbers or a p-adic field. Number theory often works with all places at once." },
        { short: "Euclidean prices", title: "Euclidean tensor geometry", level: "node", strand: "Tensors", claimed: true, state: { show: "concepts,statements,conjectures,theories", node: "y|la:euclidean-tensor-geometry" },
          text: "From here on the material is claimed. The indices of a tensor are placed at points of a real Hilbert space, and the tensor is measured by prices from Strassen's spectrum: a wire costs its length, and a bit shared among finitely many sites costs the mean width of their convex hull. Claimed by an unnamed internal OpenAI model in November 2026; no expert has checked it yet." },
        { short: "Two-error bound", title: "Two-error bound for planar tensor functionals", level: "node", strand: "Tensors", claimed: true, state: { show: "concepts,statements,conjectures,theories", node: "t|dio:two-error-bound" },
          text: "The claimed bound says that an approximation with a small error and an error divisible by a power of 2 cannot be much cheaper than the tensor itself. Its claimed proof uses the Euclidean prices and Strassen's spectral theorem." },
        { short: "Adelic comparison", title: "Adelic comparison theorem for tensors", level: "node", strand: "Both strands", claimed: true, state: { show: "concepts,statements,conjectures,theories", node: "t|ant:adelic-comparison-theorem" },
          text: "Here the two strands meet. The claimed theorem compares a geometric functional, built from Euclidean prices, with local functionals at all places of a number field, an extension of the product formula to tensors. Its claimed proof uses the two-error bound, the Euclidean prices, Strassen's theorem and the product formula." },
        { short: "The theory", title: "Arithmetic tensor geometry", level: "node", strand: "Both strands", claimed: true, state: { show: "concepts,statements,conjectures,theories", node: "y|dio:arithmetic-tensor-geometry" },
          text: "The two-error bound and the adelic comparison theorem are the central results of the theory: Euclidean tensor geometry extended to tensors over number fields. Manuscripts of an unnamed internal OpenAI model, December 2026; no expert has checked the proofs yet." },
        { short: "GRH, abc, Schanuel", title: "What is claimed from it", level: "relation", strand: "Uses of the theory", claimed: true, state: { show: "statements,conjectures", node: "t|ant:adelic-comparison-theorem", ndir: "out", via: "proof" },
          text: "Claimed proofs of the generalized Riemann hypothesis, the abc conjecture and Schanuel's conjecture use the adelic comparison theorem. On the map a statement whose proofs are all only claimed, not yet confirmed by experts, carries a white centre." },
        { short: "If GRH holds", title: "Proved if the generalized Riemann hypothesis holds", level: "relation", strand: "Uses of the theory", claimed: true, state: { show: "statements,conjectures", node: "t|ar:generalized-riemann-hypothesis", ndir: "out", via: "proof" },
          text: "Many statements are proved under the generalized Riemann hypothesis: Artin's conjecture on primitive roots (Hooley, 1967) and a square-root error term in the Chebotarev density theorem (Lagarias and Odlyzko, 1977), among others. They would become theorems only once a proof of the hypothesis is confirmed." },
      ] },
    // highlights as one list (user, 17 November 2026: "Highlights als Liste, die Knoten werden nicht mehr einzeln aufgeführt sondern
    // müssen in der Karte angeklickt werden"); members the eight highlights chosen in todo B156, task K6, since todo B591.5 the
    // nodes with the tag highlights: true
    // not offered in Explore (hidden; user, 22 November 2026: "Highlights streichen"); the tags and the members stay
    { id: "highlights", kind: "list", group: "interesting", hidden: true, title: "Highlights", short: "Highlights", tag: "Highlight", line: "Theorems and objects with several proofs or many statements about them",
      text: "Eight theorems and objects chosen for this map because they have several proofs or many statements about them; click one on the map to see it.",
      origin: "published", foundBy: "Chosen for this map (todo B156)",
      members: "data" },
    { id: "wiki", kind: "list", group: "curated", title: "Wikipedia's list of theorems", short: "Wikipedia's list of theorems", tag: "Wikipedia list", line: "The theorems Wikipedia lists by name",
      text: "The theorems that Wikipedia lists by name in its List of theorems (1282 entries on 9 November 2026); the map shows those it contains.",
      origin: "published", source: { work: "WikiListOfTheorems" },
      members: "data" },
    { id: "wiki-glossaries", kind: "list", group: "curated", title: "Wikipedia's glossaries", short: "Wikipedia's glossaries", tag: "Wikipedia glossary", line: "Concepts defined in Wikipedia's glossaries",
      text: "The concepts defined in Wikipedia glossaries: the glossaries of areas of mathematics, from linear algebra to general topology, and for areas without one the glossaries of neighbouring fields such as logic, computer science, physics and economics; the map shows those it contains.",
      origin: "published", source: { work: "WikiGlossariesOfMathematics" },
      members: "data" },
    { id: "book", kind: "list", group: "curated", title: "Proofs from THE BOOK", short: "THE BOOK", tag: "THE BOOK", line: "Aigner and Ziegler's candidates for perfect proofs",
      text: "Aigner and Ziegler's collection of proofs in the spirit of Erdős's “Book”, in which God keeps the perfect proofs.",
      origin: "published", source: { work: "AZ2018" },
      members: "data" },
    // three further published lists (todo B424.4; user, 16 November 2026: "Curated lists: die 100 Theorem, die 1000 Theoreme
    // (Lean?) Wikipedia: List of concepts"); raw data and matching in reports/B424 2026-11-16 Listen 100 und 1000 Theorems/
    { id: "freek-100", kind: "list", group: "curated", title: "Formalizing 100 Theorems", short: "100 Theorems", tag: "100 Theorems", line: "Freek Wiedijk's list of formalized theorems",
      text: "The theorems of Freek Wiedijk's list “Formalizing 100 Theorems”, which records which proof assistants have formalized them; the map shows those it contains.",
      origin: "published", source: { work: "Wiedijk100" },
      members: "data" },
    // the theorems of "1000+ theorems" (todo B424.4, again with todo B581; user, 20 November 2026: "1000+ formalized theorems
    // (JETZT DOCH!)"): members by tag, matched by tests/list-sources.js (matchThousand). Not offered in Explore (hidden; user,
    // 22 November 2026: "Quickfix: 1000+ lean beweise raus aus Explore"); the tags and the members stay
    { id: "thousand-plus", kind: "list", group: "curated", hidden: true, title: "1000+ formalized theorems", short: "1000+ theorems", tag: "1000+ theorems", line: "Over a thousand theorems of Wikipedia and their formalizations",
      text: "The theorems of the list “1000+ theorems” (Freek Wiedijk and others), which records for about 1200 theorems of Wikipedia which proof assistants have formalized them; the map shows those it contains.",
      origin: "published", source: { work: "Plus1000", url: "https://1000-plus.github.io/all" },
      members: "data" },
    // the list "Proofs verified in Lean" (lean-proofs, todo B443) is taken out for now (user, 21 November 2026: "Proofs verified
    // in Lean kann erst mal raus -> Backlog"; backlog B601); its rule leanProofs stays in tests/collection-rules.js
    // the section "In depth" (user, 22 November 2026): first the statements with a link to an original paper (todo B607.4). The
    // four lists of the section are presets of the switches of the panel "Filters" (todo B617, B942: filterOnly, their rows in
    // graphs/ACTIONS.md set orig, pgraph, fstate, formal); the rules stay in tests/collection-rules.js for the counts
    { id: "original-proofs", kind: "list", group: "in-depth", hidden: true, origin: "computed", filterOnly: true, title: "Statements with original proofs", short: "Original proofs", line: "A proof with a link to the paper in which it first appeared",
      rule: "Statements with a proof whose original paper the data link (field originalPaper of the proof).",
      text: "For these statements the card links the paper in which a proof first appeared, under “► Original proof” of that proof. The list sets the filter “With original proof”, which can be changed while it is chosen." },
    // statements with a proof graph derived from a written proof (todo B540.7): every theorem with a proof that has a
    // reconstruction B in data/proof-variants.js (tests/collection-rules.js)
    { id: "written-proof-graphs", kind: "list", group: "in-depth", hidden: true, origin: "computed", filterOnly: true, title: "Statements with proof graphs", short: "Proof graphs", line: "A proof graph that an AI derived from a written proof",
      rule: "Statements with a proof whose premises an AI model derived from a written proof (reconstruction B).",
      text: "For these statements an AI model derived from a written proof the results it applies, its intermediate results and its idea, each with the place in the text. The card of the statement says whether a second AI instance or an expert has reviewed it. The list sets the filter “With proof graphs”, which can be changed while it is chosen." },
    // statements stated in Lean (todo B942; user, 4 December 2026: "Explore unterscheiden zwischen Formalized statements und
    // Statements with formalized proofs"; only Lean since todo B1012): an entry of formal with system lean and match same or
    // general at any level (FORMAL_AI.summary(t).leanStatement), or a proof graph read from Lean; also conjectures
    { id: "formalized-statements", kind: "list", group: "in-depth", hidden: true, origin: "computed", filterOnly: true, title: "Formalized statements", short: "Formalized statements", line: "Stated in Lean, proved or not",
      rule: "Statements and conjectures that are stated in Lean (any level, the formal statement is ours or implies it).",
      text: "These statements are written in the formal language of the proof assistant Lean, so that a computer can check a proof of them. Some are formally proved, others only stated; among them are open conjectures. A formalization of only a special case or a part does not count. The list sets the filter “With Lean formalization”, which can be changed while it is chosen." },
    // statements with a formalized proof (todo B443; user, 22 November 2026: "Statements with formalizations LEAN etc., also
    // graphs"; title since todo B942): a complete formalization in Lean or another proof assistant, or a proof graph read from
    // Lean (reconstruction C); the id stays for old addresses
    { id: "lean-formalized", kind: "list", group: "in-depth", hidden: true, origin: "computed", filterOnly: true, title: "Statements with formalized proofs", short: "Formalized proofs", line: "Proved in Lean or another proof assistant; some with a proof graph",
      rule: "Statements with a complete formalization in Lean or another proof assistant (statement and a proof without gaps), or with a proof whose premises were derived from a formalized proof in Lean (reconstruction C).",
      text: "A computer has checked every step of some proof of these statements in a proof assistant such as Lean. The proof shown on this map may follow a different route; for some statements the map also shows the proof graph read from the Lean proof. The list sets the filter “With formalized proof”, which can be changed while it is chosen." },
    // proof graphs from Lean alone: not offered in Explore, its members are in "Statements with formalized proofs" (user,
    // 22 November 2026: "also graphs")
    { id: "formal-proof-graphs", kind: "list", group: "in-depth", hidden: true, origin: "computed", title: "Proof graphs derived from Lean", short: "Proof graphs from Lean", line: "Theorems whose proof graph an AI derived from a Lean proof",
      rule: "Theorems with a proof whose premises were derived from a formalized proof in Lean (reconstruction C).",
      text: "For these theorems the results a proof applies were derived from a proof in the proof assistant Lean. The card of the theorem names the Lean declaration.",
      members: "data" },
    // theorems with an AI proof (todo B366.7; user, 16 November 2026: "Explore-Liste KI-generated proofs", "auch beanspruchte"),
    // under "Curated lists" (user, 22 November 2026: "Theorems with AI-generated proofs -> Curated, Unterzeile "proved by a large
    // reasoning model"")
    { id: "ai-proofs", kind: "list", group: "in-depth", origin: "computed", title: "Theorems with AI-generated proofs", short: "AI proofs", line: "Proved by a large language model",
      rule: "Theorems with a proof that an AI system found wholly or in substantial part, confirmed or only claimed (not withdrawn).",
      text: "Theorems with a proof that an AI system found wholly or in substantial part, confirmed or only claimed (not withdrawn).",
      members: "data" },
    // the theorems with the longest time from the first statement to the first proof (todo B337; user, 14 November 2026: "Die am
    // längste unbewiesenen Sätz"): at least a hundred years between the middles of stated and year (tests/collection-rules.js)
    { id: "longest-open", kind: "list", group: "in-depth", origin: "computed", title: "Longest from statement to proof", short: "Longest open", line: "A hundred years or more from the first statement to the first proof",
      rule: "Theorems whose first proof came at least a hundred years after their first statement (stated and year of the data, middles of the spans).",
      text: "Theorems that waited a hundred years or more between their first statement and their first proof, such as Fermat's Last Theorem (1637 to 1995) and the Kepler conjecture (1611 to 1998). Only theorems with a recorded year of statement count.",
      members: "data" },
    // the most used theorems, concepts and methods (todo B336; user, 14 November 2026: "Die ambhäufigst genutzten Sätze Konzepte
    // Methoden"): the twenty with the most uses each (tests/collection-rules.js, mostUsed)
    { id: "most-used-theorems", kind: "list", group: "most-used", origin: "computed", title: "Most used theorems", short: "Most used theorems", line: "The twenty theorems most often used as a premise",
      rule: "The twenty theorems named in the premises of the most proofs.",
      text: "The twenty theorems that the most proofs in the data use as a premise.", members: "data" },
    { id: "most-used-concepts", kind: "list", group: "most-used", origin: "computed", title: "Most used concepts", short: "Most used concepts", line: "The twenty concepts most often used in definitions and statements",
      rule: "The twenty concepts named most often in the definitions of other concepts (uses, isA) and in statements (concepts).",
      text: "The twenty concepts that the most definitions and statements in the data use.", members: "data" },
    { id: "most-used-methods", kind: "list", group: "most-used", origin: "computed", title: "Most used methods", short: "Most used methods", line: "The twenty proof methods used in the most proofs",
      rule: "The twenty methods named in the most proofs.",
      text: "The twenty proof methods that the most proofs in the data use.", members: "data" },
    // "Easy to state, hard to prove" is a list among the lists (todo B424.3); "For beginners" and "All expositions" left out
    // (user, 16 November 2026: "For beginners erst mal wieder raus", "All expositions kann ganz raus"; rules kept in
    // tests/collection-rules.js)
    { id: "easy-hard", kind: "list", group: "in-depth", origin: "computed", filterOnly: true, title: "Easy statements with hard proofs", short: "Easy to state, hard to prove", line: "Simple to state; even the easiest proof is hard",
      rule: "Theorems whose statement is easy to understand (complexity at most 2) while even their easiest proof in the data is hard (complexity at least 4).",
      text: "Theorems whose statement is easy to understand (complexity at most 2) while even their easiest proof in the data is hard (complexity at least 4). The list sets the filters; each can be changed while it is chosen." },
    // the work of the Fields Medalists 1936 to 2026 (todo B375; user, 15 November 2026: "Sätze oder Theorien für die es die
    // Fields-Medaille gegeben hat"): the nodes the citations name or clearly mean, matched by hand in
    // reports/B375 2026-11-17 Fields-Medaille/zuordnung.json; under "Curated lists" (user, 22 November 2026: "Fields Medal work ->
    // Curated")
    { id: "fields-medal", kind: "list", group: "prizes", title: "Fields Medal work", short: "Fields Medal", tag: "Fields Medal work", line: "Theorems and theories named in the citations of the Fields Medals",
      text: "The Fields Medal honours people, not theorems; this list follows the citations of the International Mathematical Union from 1936 to 2026 and shows the theorems, concepts, methods and theories they name.",
      origin: "published", source: { work: "IMUFieldsMedal" },
      members: "data" },
    // the citations of the Abel Prize, matched by hand in reports/B661 2026-11-23 Abelpreis/zuordnung.json (todo B661; user,
    // 23 November 2026: "Tag "abel" und analog zu "fields" zuweisen")
    { id: "abel-prize", kind: "list", group: "prizes", title: "Abel Prize work", short: "Abel Prize", tag: "Abel Prize work", line: "Theorems and theories named in the citations of the Abel Prizes",
      text: "The Abel Prize honours people, not theorems; this list follows the citations of the Norwegian Academy of Science and Letters from 2003 to 2026 and shows the theorems, concepts, methods and theories they name.",
      origin: "published", source: { work: "AbelPrizeCitations" },
      members: "data" },
    // the citations of the Wolf Prize in Mathematics and of the Shaw Prize in Mathematical Sciences, matched by hand in
    // reports/B663 2026-11-23 Preislisten/zuordnung-wolf.json and zuordnung-shaw.json (todo B663; user, 23 November 2026: "ein, zwei
    // weitere Preise berücksichtigen")
    { id: "wolf-prize", kind: "list", group: "prizes", title: "Wolf Prize work", short: "Wolf Prize", tag: "Wolf Prize work", line: "Theorems and theories named in the Wolf Prize citations",
      text: "The Wolf Prize honours people, not theorems; this list follows the citations of the Wolf Foundation from 1978 to 2026 and shows the theorems, concepts, methods and theories they name.",
      origin: "published", source: { work: "WolfPrizeCitations" },
      members: "data" },
    { id: "shaw-prize", kind: "list", group: "prizes", title: "Shaw Prize work", short: "Shaw Prize", tag: "Shaw Prize work", line: "Theorems and theories named in the Shaw Prize citations",
      text: "The Shaw Prize honours people, not theorems; this list follows the citations of the Shaw Prize Foundation from 2004 to 2026 and shows the theorems, concepts, methods and theories they name.",
      origin: "published", source: { work: "ShawPrizeCitations" },
      members: "data" },
    // the nodes of the public Lean blueprints (todo B653.2; user, 23 November 2026: "Ich möchte auf jeden Fall ein tag
    // "lean-blueprint" und es großzügig vergeben"): every node that a public blueprint states as its main goal or contains as a
    // named or clearly identifiable result or definition, matched by hand in reports/B653 2026-11-23 Lean-Blueprints/zuordnung.json;
    // the tag names the projects
    { id: "lean-blueprint", kind: "list", group: "in-depth", title: "Lean blueprints", short: "Lean blueprint", tag: "Lean blueprint", line: "Results and definitions of public Lean blueprints",
      text: "A blueprint is the written plan of a project that formalizes a proof in the proof assistant Lean, with a graph of its results and definitions. This list shows the theorems, concepts, methods and theories that a public blueprint states as its goal or contains.",
      origin: "published", source: { work: "LeanBlueprint" },
      members: "data" },
    // the statements proved under a form of the Riemann hypothesis (todo B610.4, B610.9; decisions F1 a, F2 a, F3 a, P1 a, P2 a of
    // B610, user, 23 November 2026: "Liste aller bedingten Beweise, die RH annehmen (web-recherche) und Tag dafür
    // ("assumes-rh")"): members by tag, matched from the work list reports/B610 2026-11-23 Bedingte Saetze/assumes-rh.json by
    // tests/list-sources.js (matchAssumesRh); the value of the tag names the hypotheses. In the section Interesting (P2 a);
    // offered in Explore since todo B610.5.6. Replaced in Explore by the computed list riemann-hypotheses (todo B610.8): hidden; the
    // tag stays as an input of that list until every tagged statement has its conditional proof in the data (todo B610.5)
    { id: "assumes-rh", kind: "list", group: "interesting", hidden: true, title: "Conditional results", short: "Conditional results", tag: "Assumes", line: "Statements proved under a form of the Riemann hypothesis",
      text: "Statements whose known proof assumes the Riemann hypothesis or one of its generalizations, collected for this map from surveys and the literature.",
      origin: "published", foundBy: "Collected for this map (todo B610)",
      members: "data" },
    // the Riemann hypotheses and the statements proved under them (todo B610.8; user, 25 November 2026: "TODO: ASAP Explore
    // Interesting The Riemann hypothesis (im Plural, auch GRH), zeigt die beiden Sätze und alle Sätze, deren Beweis sie
    // verwenden, mit Pfeilen"): computed (rule centralUsers of tests/collection-rules.js), so that it grows with the conditional
    // proofs of todo B610.5; the groups of the former list assumes-rh, one per hypothesis. Not offered in Explore since todo
    // B1047 (two lists in its place, below); it stays for older addresses
    { id: "riemann-hypotheses", kind: "list", group: "interesting", hidden: true, origin: "computed", title: "The Riemann hypotheses", short: "Riemann hypotheses", line: "The Riemann hypotheses and the statements proved under them",
      rule: "The Riemann hypothesis and the generalized Riemann hypotheses, every statement with a proof whose premises name one of them, and the statements with the tag assumes-rh.",
      text: "The Riemann hypothesis, its generalizations, and the statements whose known proof assumes one of them; arrows lead from each hypothesis to the statements whose proof uses it.",
      central: ["t|ar:riemann-hypothesis", "t|ar:generalized-riemann-hypothesis", "t|ar:grh-dirichlet-l-functions"],
      parts: [
        { id: "rh", tag: "RH", title: "Riemann hypothesis" },
        { id: "grh", tag: "GRH", title: "Generalized Riemann hypothesis", line: "For Dirichlet L-functions" },
        { id: "erh", tag: "ERH", title: "Extended Riemann hypothesis", line: "For Dedekind zeta functions and Hecke L-functions" },
        { id: "artin", tag: "Artin RH", title: "Riemann hypothesis for Artin L-functions" },
        { id: "grand", tag: "Grand RH", title: "Grand Riemann hypothesis", line: "For automorphic L-functions" },
      ],
      members: "data" },
    // the two lists of Explore in place of riemann-hypotheses (todo B1047; user, 8 December 2026: "Quickfix: zwei Explore-Einträge
    // 1. The Riemann hypothesis 2. The Generalized Riemann hypothesis"): computed as that list (rule centralUsers), each with its
    // central nodes and the statements with the tag assumes-rh whose value names one of the hypotheses in assumes
    { id: "riemann-hypothesis", kind: "list", group: "interesting", origin: "computed", title: "The Riemann hypothesis", short: "Riemann hypothesis", line: "The Riemann hypothesis and the statements proved under it",
      rule: "The Riemann hypothesis, every statement with a proof whose premises name it, and the statements with the tag assumes-rh for RH.",
      text: "The Riemann hypothesis and the statements whose known proof assumes it; arrows lead from the hypothesis to the statements whose proof uses it.",
      central: ["t|ar:riemann-hypothesis"], assumes: ["rh"],
      members: "data" },
    { id: "generalized-riemann-hypothesis", kind: "list", group: "interesting", origin: "computed", title: "The generalized Riemann hypothesis", short: "Generalized Riemann hypothesis", line: "Its forms for L-functions and the statements proved under them",
      rule: "The generalized Riemann hypotheses, every statement with a proof whose premises name one of them, and the statements with the tag assumes-rh for GRH, ERH, the Riemann hypothesis for Artin L-functions or the grand Riemann hypothesis.",
      text: "The generalized Riemann hypotheses (for Dirichlet L-functions, Dedekind zeta functions, Artin and automorphic L-functions) and the statements whose known proof assumes one of them; arrows lead from each hypothesis to the statements whose proof uses it.",
      central: ["t|ar:generalized-riemann-hypothesis", "t|ar:grh-dirichlet-l-functions"], assumes: ["grh", "erh", "artin", "grand"],
      members: "data" },
    // the list π (todo B672; user, 24 November 2026: "Sätze über Pi + Objekt Pi taggen und als interessante Liste"): members by
    // tag, chosen by hand in reports/B672 2026-11-24 Liste Pi/zuordnung.json: the statements in which π is the subject and the
    // concept π, not the theorems in which π only occurs as a constant
    { id: "pi", kind: "list", group: "interesting", title: "The number π", short: "The number π", tag: "About π", line: "Formulas for π, its transcendence, and where π appears",
      text: "The number π and the statements about it: formulas that compute π, its irrationality and transcendence, and results in which π appears unexpectedly, such as Buffon's needle and the probability 6/π<sup>2</sup> that two integers are coprime.",
      origin: "published", foundBy: "Chosen for this map (todo B672)",
      // the concept π is the central node (todo B610.8): its edges to the statements about π
      central: ["c|ana:pi"],
      members: "data" },
    // computed lists (todo B373): members by the rules of tests/collection-rules.js, written by tests/make-collections.js
    // one list per channel (todo B417; user, 16 November 2026: "darunter die 5-10 wichtigsten Kanäle. Mathologer, Numberphile,
    // 3blue1brown, explizit: Peakmath"): the members are the nodes with a link of that source (tests/collection-rules.js)
    { id: "expo-3blue1brown", kind: "list", group: "expositions", origin: "computed", channel: "3blue1brown", title: "3Blue1Brown", short: "3Blue1Brown", line: "Theorems, concepts, methods and theories 3Blue1Brown explains",
      rule: "Theorems, concepts, methods and theories with at least one video of 3Blue1Brown in shared_scripts/expositions.js.", text: "Theorems, concepts, methods and theories with at least one video of 3Blue1Brown; each link was checked when it was entered.", members: "data" },
    { id: "expo-numberphile", kind: "list", group: "expositions", origin: "computed", channel: "numberphile", title: "Numberphile", short: "Numberphile", line: "Theorems, concepts, methods and theories Numberphile explains",
      rule: "Theorems, concepts, methods and theories with at least one video of Numberphile in shared_scripts/expositions.js.", text: "Theorems, concepts, methods and theories with at least one video of Numberphile; each link was checked when it was entered.", members: "data" },
    { id: "expo-mathologer", kind: "list", group: "expositions", origin: "computed", channel: "mathologer", title: "Mathologer", short: "Mathologer", line: "Theorems, concepts, methods and theories Mathologer explains",
      rule: "Theorems, concepts, methods and theories with at least one video of Mathologer in shared_scripts/expositions.js.", text: "Theorems, concepts, methods and theories with at least one video of Mathologer; each link was checked when it was entered.", members: "data" },
    { id: "expo-peakmath", kind: "list", group: "expositions", origin: "computed", channel: "peakmath", title: "PeakMath", short: "PeakMath", line: "Theorems, concepts, methods and theories PeakMath explains",
      rule: "Theorems, concepts, methods and theories with at least one video of PeakMath in shared_scripts/expositions.js.", text: "Theorems, concepts, methods and theories with at least one video of PeakMath; each link was checked when it was entered.", members: "data" },
    { id: "expo-michaelpenn", kind: "list", group: "expositions", origin: "computed", channel: "michaelpenn", title: "Michael Penn", short: "Michael Penn", line: "Theorems, concepts, methods and theories Michael Penn explains",
      rule: "Theorems, concepts, methods and theories with at least one video of Michael Penn in shared_scripts/expositions.js.", text: "Theorems, concepts, methods and theories with at least one video of Michael Penn; each link was checked when it was entered.", members: "data" },
    { id: "expo-mathemaniac", kind: "list", group: "expositions", origin: "computed", channel: "mathemaniac", title: "Mathemaniac", short: "Mathemaniac", line: "Theorems, concepts, methods and theories Mathemaniac explains",
      rule: "Theorems, concepts, methods and theories with at least one video of Mathemaniac in shared_scripts/expositions.js.", text: "Theorems, concepts, methods and theories with at least one video of Mathemaniac; each link was checked when it was entered.", members: "data" },
    { id: "expo-trefor", kind: "list", group: "expositions", origin: "computed", channel: "trefor", title: "Dr. Trefor Bazett", short: "Dr. Trefor Bazett", line: "Theorems, concepts, methods and theories Dr. Trefor Bazett explains",
      rule: "Theorems, concepts, methods and theories with at least one video of Dr. Trefor Bazett in shared_scripts/expositions.js.", text: "Theorems, concepts, methods and theories with at least one video of Dr. Trefor Bazett; each link was checked when it was entered.", members: "data" },
    { id: "expo-pbsinfiniteseries", kind: "list", group: "expositions", origin: "computed", channel: "pbsinfiniteseries", title: "PBS Infinite Series", short: "PBS Infinite Series", line: "Theorems, concepts, methods and theories PBS Infinite Series explains",
      rule: "Theorems, concepts, methods and theories with at least one video of PBS Infinite Series in shared_scripts/expositions.js.", text: "Theorems, concepts, methods and theories with at least one video of PBS Infinite Series; each link was checked when it was entered.", members: "data" },
    // the most prolific contributors (todo B471, B360.6): the ten persons with the most nodes, in the order of the ranking
    // Claude Shannon alone on the tenth place with 52 nodes (17 December 2026; Euclid and Garrett Birkhoff with 50 left the list;
    // rule topPersons)
    { id: "top-alexander-grothendieck", kind: "person", group: "prolific", person: "alexander-grothendieck", title: "Alexander Grothendieck", line: "Contributions by Grothendieck" },
    { id: "top-leonhard-euler", kind: "person", group: "prolific", person: "leonhard-euler", title: "Leonhard Euler", line: "Contributions by Euler" },
    { id: "top-carl-friedrich-gauss", kind: "person", group: "prolific", person: "carl-friedrich-gauss", title: "Carl Friedrich Gauss", line: "Contributions by Gauss" },
    { id: "top-augustin-louis-cauchy", kind: "person", group: "prolific", person: "augustin-louis-cauchy", title: "Augustin-Louis Cauchy", line: "Contributions by Cauchy" },
    { id: "top-paul-erdos", kind: "person", group: "prolific", person: "paul-erdos", title: "Paul Erdős", line: "Contributions by Erdős" },
    { id: "top-richard-dedekind", kind: "person", group: "prolific", person: "richard-dedekind", title: "Richard Dedekind", line: "Contributions by Dedekind" },
    { id: "top-david-hilbert", kind: "person", group: "prolific", person: "david-hilbert", title: "David Hilbert", line: "Contributions by Hilbert" },
    { id: "top-john-von-neumann", kind: "person", group: "prolific", person: "john-von-neumann", title: "John von Neumann", line: "Contributions by von Neumann" },
    { id: "top-samuel-eilenberg", kind: "person", group: "prolific", person: "samuel-eilenberg", title: "Samuel Eilenberg", line: "Contributions by Eilenberg" },
    { id: "top-claude-shannon", kind: "person", group: "prolific", person: "claude-shannon", title: "Claude Shannon", line: "Contributions by Shannon" },
    // related areas: since todo B518.10 computed from the closeness (related of collections-data.js, rule relatedAreas of
    // tests/collection-rules.js); the list of the coordinator of todo B276 went with it
  ],
  // search addresses checked on 11 November 2026 with an automated request: Wikipedia, MathWorld, PlanetMath, nLab and Lean
  // answered 200; ProofWiki answered 403 to the automated client (a block of robots, the address is MediaWiki's standard search)
  elsewhere: [
    { id: "wikipedia", name: "Wikipedia", text: "General encyclopedia; most theorems and concepts have an article.",
      url: "https://en.wikipedia.org/w/index.php?search={q}", for: ["theorem", "concept"] },
    { id: "mathworld", name: "Wolfram MathWorld", text: "Encyclopedia of mathematics with formulas and references.",
      url: "https://mathworld.wolfram.com/search/?query={q}", for: ["theorem", "concept"] },
    { id: "proofwiki", name: "ProofWiki", text: "Proofs written out in full, step by step, with the definitions they use.",
      url: "https://proofwiki.org/w/index.php?search={q}", for: ["proof"] },
    { id: "planetmath", name: "PlanetMath", text: "Encyclopedia written by its readers, with definitions and proofs.",
      url: "https://planetmath.org/search?search_api_fulltext={q}", for: ["theorem", "concept"] },
    { id: "mathlib", name: "Lean / Mathlib", text: "The formal library: the name of the theorem in Mathlib, if it is formalized.",
      url: "https://leanprover-community.github.io/mathlib4_docs/search.html?q={q}", for: ["proof"] },
  ],
};
