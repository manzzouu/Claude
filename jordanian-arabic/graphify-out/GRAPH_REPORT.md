# Graph Report - jordanian-arabic  (2026-12-06)

## Corpus Check
- 36 files · ~169,825 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: (none) 1)

## Summary
- 194 nodes · 378 edges · 14 communities (13 shown, 1 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 23 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `23afcf30`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- placesx.js
- ammanStreetX
- rumStreetX
- aqabaStreetX
- sceneHTML
- world.js
- fx.js
- pxraster.js
- build.py
- plCur
- stampCheck
- swipeback.js
- step
- Recorded Jordanian voices

## God Nodes (most connected - your core abstractions)
1. `ammanStreetX()` - 18 edges
2. `irbidStreetX()` - 14 edges
3. `pxrBuild()` - 11 edges
4. `sceneHTML()` - 11 edges
5. `pxrStyle()` - 9 edges
6. `main()` - 8 edges
7. `jerashStreetX()` - 8 edges
8. `petraStreetX()` - 8 edges
9. `rumStreetX()` - 8 edges
10. `xsSign()` - 8 edges

## Surprising Connections (you probably didn't know these)
- `jerashStreetX()` --calls--> `xsSign()`  [EXTRACTED]
  js/placesx.js → js/placesx.js  _Bridges community 0 → community 2_
- `jerashStreetX()` --calls--> `xsStall()`  [EXTRACTED]
  js/placesx.js → js/placesx.js  _Bridges community 0 → community 3_
- `irbidStreetX()` --calls--> `xsCactus()`  [EXTRACTED]
  js/placesx.js → js/placesx.js  _Bridges community 0 → community 1_
- `ammanStreetX()` --calls--> `xsDallah()`  [EXTRACTED]
  js/placesx.js → js/placesx.js  _Bridges community 1 → community 2_
- `ammanStreetX()` --calls--> `xsLamp()`  [EXTRACTED]
  js/placesx.js → js/placesx.js  _Bridges community 1 → community 3_

## Import Cycles
- None detected.

## Communities (14 total, 1 thin omitted)

### Community 0 - "placesx.js"
Cohesion: 0.15
Nodes (11): jerashGround(), jerashStreetX(), petraGround(), petraNightStreetX(), petraStreetX(), tombFacade(), xsCactus(), xsCandleRow() (+3 more)

### Community 1 - "ammanStreetX"
Cohesion: 0.22
Nodes (15): ammanStreetX(), irbidStreetX(), xsBarber(), xsBike(), xsBusStop(), xsCrates(), xsDrain(), xsGas() (+7 more)

### Community 2 - "rumStreetX"
Cohesion: 0.27
Nodes (10): acacia(), rumGround(), rumStreetX(), starsGround(), starsStreetX(), xsCar(), xsDallah(), xsFire() (+2 more)

### Community 3 - "aqabaStreetX"
Cohesion: 0.29
Nodes (8): aqabaGround(), aqabaStreetX(), deadGround(), deadStreetX(), xsLamp(), xsLounger(), xsStall(), xsUmbrella()

### Community 4 - "sceneHTML"
Cohesion: 0.25
Nodes (8): actorsHTML(), guideAv(), guideHTML(), runnerHTML(), sceneHTML(), skyHTML(), skyOf(), weatherHTML()

### Community 7 - "world.js"
Cohesion: 0.12
Nodes (10): applyPlace(), layerHTML(), seasonFor(), seasonPal(), setSeason(), tileSVG(), travelShow(), unlocksFor() (+2 more)

### Community 8 - "fx.js"
Cohesion: 0.12
Nodes (25): acInit(), buzz(), checkQuests(), degFreq(), drum(), end(), ensureQuests(), fxPanel() (+17 more)

### Community 10 - "pxraster.js"
Cohesion: 0.20
Nodes (19): pxrBuild(), pxrCanvas(), pxrFonts(), pxrHash(), pxrHSL(), pxrImage(), pxrIsInk(), pxrKey() (+11 more)

### Community 13 - "build.py"
Cohesion: 0.16
Nodes (5): main(), request(), ssml(), synth(), vp_key()

### Community 18 - "plCur"
Cohesion: 0.38
Nodes (7): jMap(), jp(), jxy(), plCur(), plLatest(), plNext(), worldBanner()

### Community 19 - "stampCheck"
Cohesion: 0.26
Nodes (12): end(), finish(), line(), passportHTML(), plOpen(), stampArt(), stampCheck(), stampHeard() (+4 more)

### Community 21 - "swipeback.js"
Cohesion: 0.43
Nodes (4): clear(), end(), finish(), paint()

### Community 23 - "step"
Cohesion: 0.39
Nodes (8): foodSVG(), hit(), hudDraw(), newWave(), pop(), say(), start(), step()

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `ammanStreetX()` connect `ammanStreetX` to `placesx.js`, `rumStreetX`, `aqabaStreetX`?**
  _High betweenness centrality (0.003) - this node is a cross-community bridge._
- **Should `placesx.js` be split into smaller, more focused modules?**
  _Cohesion score 0.14761904761904762 - nodes in this community are weakly interconnected._
- **Why does `irbidStreetX()` connect `ammanStreetX` to `placesx.js`, `rumStreetX`, `aqabaStreetX`?**
  _High betweenness centrality (0.001) - this node is a cross-community bridge._
- **Should `world.js` be split into smaller, more focused modules?**
  _Cohesion score 0.11594202898550725 - nodes in this community are weakly interconnected._
- **Should `fx.js` be split into smaller, more focused modules?**
  _Cohesion score 0.12413793103448276 - nodes in this community are weakly interconnected._