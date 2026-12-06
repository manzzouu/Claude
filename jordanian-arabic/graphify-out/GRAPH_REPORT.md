# Graph Report - jordanian-arabic  (2026-12-06)

## Corpus Check
- 63 files · ~233,223 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: (none) 1)

## Summary
- 585 nodes · 1195 edges · 31 communities (21 shown, 10 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 66 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `4e7eb7e1`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- placesx.js
- placesz.js
- placesy.js
- cedar
- deep.js
- hud.js
- world.js
- fx.js
- pxraster.js
- hubs.js
- build.py
- prerender.js
- build.sh
- stage.js
- bidi.js
- atlas.js
- app.js
- swipeback.js
- app2.js
- practice.js
- mission.js
- journey.js
- Recorded Jordanian voices
- voice.js

## God Nodes (most connected - your core abstractions)
1. `ammanStreetX()` - 18 edges
2. `atInit()` - 17 edges
3. `atHTML()` - 15 edges
4. `irbidStreetX()` - 14 edges
5. `atP()` - 13 edges
6. `atTrip()` - 13 edges
7. `pxrBuild()` - 13 edges
8. `atHere()` - 11 edges
9. `next()` - 11 edges
10. `sceneHTML()` - 11 edges

## Surprising Connections (you probably didn't know these)
- `atTween()` --indirect_call--> `step()`  [INFERRED]
  js/atlas.js → js/world.js
- `main()` --calls--> `vp_key()`  [EXTRACTED]
  tools/voicepack/fix.py → tools/voicepack/build.py
- `one()` --calls--> `vp_key()`  [EXTRACTED]
  tools/voicepack/fix.py → tools/voicepack/build.py

## Import Cycles
- None detected.

## Communities (31 total, 10 thin omitted)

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

### Community 5 - "deep.js"
Cohesion: 0.23
Nodes (17): advStories(), dpBuild(), end(), show(), dpChunks(), dpDraw(), dpLines(), dpListen() (+9 more)

### Community 6 - "hud.js"
Cohesion: 0.24
Nodes (17): hostCheer(), hostMet(), hostsCard(), hudAria(), hudClose(), hudEl(), hudFill(), hudHTML() (+9 more)

### Community 7 - "world.js"
Cohesion: 0.06
Nodes (52): actorsHTML(), applyPlace(), end(), finish(), foodSVG(), guideAv(), guideHTML(), hit() (+44 more)

### Community 8 - "fx.js"
Cohesion: 0.12
Nodes (25): acInit(), buzz(), checkQuests(), degFreq(), drum(), end(), ensureQuests(), fxPanel() (+17 more)

### Community 10 - "pxraster.js"
Cohesion: 0.16
Nodes (28): pxrBuild(), pxrCanvas(), pxrDataURL(), pxrDB(), pxrFile(), pxrFonts(), pxrGet(), pxrHash() (+20 more)

### Community 11 - "hubs.js"
Cohesion: 0.39
Nodes (6): hdrSetup(), hdrUpdate(), isDark(), skillBehind(), skillPanel(), skillWeek()

### Community 13 - "build.py"
Cohesion: 0.11
Nodes (13): main(), request(), small(), ssml(), synth(), vp_key(), clean(), decide() (+5 more)

### Community 17 - "stage.js"
Cohesion: 0.57
Nodes (5): stgHTML(), stgKey(), stgPage(), stgSide(), stgSign()

### Community 18 - "bidi.js"
Cohesion: 0.70
Nodes (4): bdChains(), bdItem(), bdSplitEdges(), bidiTidy()

### Community 19 - "atlas.js"
Cohesion: 0.10
Nodes (54): atAdapt(), atApply(), atArc(), atAt(), atBB(), atBoard(), atBurst(), atC() (+46 more)

### Community 20 - "app.js"
Cohesion: 0.06
Nodes (62): addXP(), applyPrefs(), arVoices(), bar(), bestDevice(), buddy(), checkBadges(), cloudSave() (+54 more)

### Community 21 - "swipeback.js"
Cohesion: 0.43
Nodes (4): clear(), end(), finish(), paint()

### Community 22 - "app2.js"
Cohesion: 0.10
Nodes (25): aiTurn(), bindMic(), bindSelf(), dailyOrder(), dictation(), end(), show(), draw() (+17 more)

### Community 23 - "practice.js"
Cohesion: 0.13
Nodes (18): buildPool(), cleanW(), deal(), end(), formulaHTML(), gEnd(), gHead(), gymPM() (+10 more)

### Community 24 - "mission.js"
Cohesion: 0.22
Nodes (15): allDone(), chapterWin(), chDone(), chIdx(), chSteps(), chStrip(), misAll(), misBar() (+7 more)

### Community 25 - "journey.js"
Cohesion: 0.24
Nodes (14): jArrive(), jLmHTML(), jNear(), jPanelHTML(), jPassFx(), jPlaceHTML(), jRefresh(), passportHTML() (+6 more)

### Community 27 - "voice.js"
Cohesion: 0.70
Nodes (4): setRate(), spdLabel(), speedRow(), voiceCard()

## Knowledge Gaps
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `step()` connect `world.js` to `atlas.js`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `atHTML()` (e.g. with `atLxHTML()` and `atStopHTML()`) actually correct?**
  _`atHTML()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `placesx.js` be split into smaller, more focused modules?**
  _Cohesion score 0.08455625436757512 - nodes in this community are weakly interconnected._
- **Why does `atTween()` connect `atlas.js` to `world.js`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Should `world.js` be split into smaller, more focused modules?**
  _Cohesion score 0.06394230769230769 - nodes in this community are weakly interconnected._
- **Why does `route()` connect `app.js` to `app2.js`?**
  _High betweenness centrality (0.015) - this node is a cross-community bridge._
- **Should `fx.js` be split into smaller, more focused modules?**
  _Cohesion score 0.12413793103448276 - nodes in this community are weakly interconnected._