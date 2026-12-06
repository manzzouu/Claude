# Graph Report - jordanian-arabic  (2026-12-06)

## Corpus Check
- 40 files · ~184,135 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 46 file(s) not represented in the graph (top: .bin 45, (none) 1)
- WARNING: 46 of 89 files seen (52%) have no supported extractor and are missing from this graph entirely. It may look complete while representing only part of the codebase.

## Summary
- 242 nodes · 454 edges · 10 communities (9 shown, 1 thin omitted)
- Extraction: 93% EXTRACTED · 7% INFERRED · 0% AMBIGUOUS · INFERRED: 32 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `fee4a203`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- placesx.js
- placesz.js
- placesy.js
- cedar
- world.js
- fx.js
- pxraster.js
- build.py
- swipeback.js
- Recorded Jordanian voices

## God Nodes (most connected - your core abstractions)
1. `ammanStreetX()` - 18 edges
2. `irbidStreetX()` - 14 edges
3. `pxrBuild()` - 11 edges
4. `sceneHTML()` - 11 edges
5. `main()` - 9 edges
6. `pxrStyle()` - 9 edges
7. `xzPlaque()` - 8 edges
8. `jerashStreetX()` - 8 edges
9. `petraStreetX()` - 8 edges
10. `rumStreetX()` - 8 edges

## Surprising Connections (you probably didn't know these)
- None detected - all connections are within the same source files.

## Import Cycles
- None detected.

## Communities (10 total, 1 thin omitted)

### Community 0 - "placesx.js"
Cohesion: 0.08
Nodes (44): acacia(), ammanStreetX(), aqabaGround(), aqabaStreetX(), deadGround(), deadStreetX(), irbidStreetX(), jerashGround() (+36 more)

### Community 1 - "placesz.js"
Cohesion: 0.21
Nodes (14): ammanY(), aqabaY(), deadY(), irbidY(), jerashY(), petraNightY(), petraY(), rumY() (+6 more)

### Community 2 - "placesy.js"
Cohesion: 0.21
Nodes (13): fg(), fgArm(), fgLeg(), pxaBuild(), pxaClass(), pxaEl(), pxaKind(), pxaPump() (+5 more)

### Community 3 - "cedar"
Cohesion: 0.20
Nodes (9): g, label, n, g, label, n, voices, cedar (+1 more)

### Community 7 - "world.js"
Cohesion: 0.07
Nodes (45): actorsHTML(), applyPlace(), end(), finish(), foodSVG(), guideAv(), guideHTML(), hit() (+37 more)

### Community 8 - "fx.js"
Cohesion: 0.12
Nodes (25): acInit(), buzz(), checkQuests(), degFreq(), drum(), end(), ensureQuests(), fxPanel() (+17 more)

### Community 10 - "pxraster.js"
Cohesion: 0.20
Nodes (19): pxrBuild(), pxrCanvas(), pxrFonts(), pxrHash(), pxrHSL(), pxrImage(), pxrIsInk(), pxrKey() (+11 more)

### Community 13 - "build.py"
Cohesion: 0.15
Nodes (6): main(), request(), small(), ssml(), synth(), vp_key()

### Community 21 - "swipeback.js"
Cohesion: 0.43
Nodes (4): clear(), end(), finish(), paint()

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Should `placesx.js` be split into smaller, more focused modules?**
  _Cohesion score 0.08455625436757512 - nodes in this community are weakly interconnected._
- **Should `world.js` be split into smaller, more focused modules?**
  _Cohesion score 0.06954997077732321 - nodes in this community are weakly interconnected._
- **Should `fx.js` be split into smaller, more focused modules?**
  _Cohesion score 0.12413793103448276 - nodes in this community are weakly interconnected._
- **Should `build.py` be split into smaller, more focused modules?**
  _Cohesion score 0.14624505928853754 - nodes in this community are weakly interconnected._