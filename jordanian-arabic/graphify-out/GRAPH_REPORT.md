# Graph Report - jordanian-arabic  (2026-12-06)

## Corpus Check
- 35 files · ~159,184 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: (none) 1)

## Summary
- 623 nodes · 1316 edges · 35 communities (23 shown, 12 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 76 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `8eef301b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- app.js
- art.js
- pixel.js
- places.js
- guide.js
- app2.js
- pxplaces.js
- world.js
- fx.js
- practice.js
- pxraster.js
- mission.js
- pxsprite.js
- build.py
- core.js
- avatar.js
- ammanSky
- pxworld.js
- plCur
- stampCheck
- rewards.js
- swipeback.js
- step
- collect.js
- Recorded Jordanian voices
- manifest.json
- conj

## God Nodes (most connected - your core abstractions)
1. `R()` - 30 edges
2. `n1()` - 28 edges
3. `Ln()` - 23 edges
4. `P()` - 20 edges
5. `bld()` - 20 edges
6. `C()` - 19 edges
7. `PX()` - 17 edges
8. `shade()` - 16 edges
9. `petInner()` - 14 edges
10. `pxBld()` - 14 edges

## Surprising Connections (you probably didn't know these)
- `jMap()` --indirect_call--> `n1()`  [INFERRED]
  jordanian-arabic/js/world.js → jordanian-arabic/js/art.js
- `jp()` --indirect_call--> `n1()`  [INFERRED]
  jordanian-arabic/js/world.js → jordanian-arabic/js/art.js

## Import Cycles
- None detected.

## Communities (35 total, 12 thin omitted)

### Community 0 - "app.js"
Cohesion: 0.06
Nodes (62): addXP(), applyPrefs(), arVoices(), bar(), bestDevice(), buddy(), checkBadges(), cloudSave() (+54 more)

### Community 1 - "art.js"
Cohesion: 0.11
Nodes (64): acUnit(), antenna(), avatarSVG(), avBody(), awning(), balcony(), bins(), bld() (+56 more)

### Community 2 - "pixel.js"
Cohesion: 0.08
Nodes (27): dk(), hx2(), lt(), mix(), noHarakat(), PX(), pxAC(), pxAnt() (+19 more)

### Community 3 - "places.js"
Cohesion: 0.10
Nodes (37): ajlounCastle(), ammanFar(), ammanStreet(), aqabaFar(), aqabaStreet(), bedTent(), bench(), classroom() (+29 more)

### Community 4 - "guide.js"
Cohesion: 0.12
Nodes (34): addWhy(), applyFreeze(), explainWrong(), firstVis(), gName(), goalBurst(), goalCard(), guideArt() (+26 more)

### Community 5 - "app2.js"
Cohesion: 0.10
Nodes (25): aiTurn(), bindMic(), bindSelf(), dailyOrder(), dictation(), end(), show(), draw() (+17 more)

### Community 6 - "pxplaces.js"
Cohesion: 0.10
Nodes (27): aqMid(), aqStreet(), dsMid(), dsStreet(), jeMid(), jeStreet(), peMid(), peStreet() (+19 more)

### Community 7 - "world.js"
Cohesion: 0.09
Nodes (21): actorsHTML(), applyPlace(), foodSVG(), guideAv(), guideHTML(), layerHTML(), newWave(), runnerHTML() (+13 more)

### Community 8 - "fx.js"
Cohesion: 0.13
Nodes (25): acInit(), buzz(), checkQuests(), degFreq(), drum(), end(), ensureQuests(), fxPanel() (+17 more)

### Community 9 - "practice.js"
Cohesion: 0.13
Nodes (18): buildPool(), cleanW(), deal(), end(), formulaHTML(), gEnd(), gHead(), gymPM() (+10 more)

### Community 10 - "pxraster.js"
Cohesion: 0.21
Nodes (18): pxrBuild(), pxrCanvas(), pxrFonts(), pxrHash(), pxrHSL(), pxrImage(), pxrIsInk(), pxrKey() (+10 more)

### Community 11 - "mission.js"
Cohesion: 0.22
Nodes (15): allDone(), chapterWin(), chDone(), chIdx(), chSteps(), chStrip(), misAll(), misBar() (+7 more)

### Community 12 - "pxsprite.js"
Cohesion: 0.18
Nodes (10): avsArm(), avsDraw(), avsFrame(), avsKey(), avsLeg(), avsOne(), avsPose(), avsSheet() (+2 more)

### Community 13 - "build.py"
Cohesion: 0.19
Nodes (4): main(), ssml(), synth(), vp_key()

### Community 14 - "core.js"
Cohesion: 0.18
Nodes (11): A(), CJ(), DLG(), hid(), lev(), norm(), simAr(), strip() (+3 more)

### Community 15 - "avatar.js"
Cohesion: 0.22
Nodes (12): avCheckUnlocks(), avItem(), avOwned(), avPanel(), avPrice(), avSwatches(), avUnlockPop(), coinFly() (+4 more)

### Community 16 - "ammanSky"
Cohesion: 0.20
Nodes (11): ammanSky(), aqabaSky(), cityCubes(), corinth(), domeMosque(), irbidSky(), jerashSky(), jerashStreet() (+3 more)

### Community 17 - "pxworld.js"
Cohesion: 0.22
Nodes (3): pxHaze(), pxSkyKey(), pxTile()

### Community 18 - "plCur"
Cohesion: 0.29
Nodes (10): jMap(), jp(), jxy(), passportHTML(), plCur(), plLatest(), plNext(), plOpen() (+2 more)

### Community 19 - "stampCheck"
Cohesion: 0.33
Nodes (9): end(), finish(), line(), stampCheck(), stampHeard(), stampP(), stampTasks(), turn() (+1 more)

### Community 20 - "rewards.js"
Cohesion: 0.54
Nodes (7): coinBurst(), dailyModal(), dailyStrip(), loginState(), luckyDrop(), rwTiles(), untilMidnight()

### Community 21 - "swipeback.js"
Cohesion: 0.43
Nodes (4): clear(), end(), finish(), paint()

### Community 23 - "step"
Cohesion: 0.70
Nodes (5): hit(), hudDraw(), pop(), start(), step()

## Knowledge Gaps
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `n1()` connect `art.js` to `plCur`?**
  _High betweenness centrality (0.038) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `n1()` (e.g. with `jMap()` and `jp()`) actually correct?**
  _`n1()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `app.js` be split into smaller, more focused modules?**
  _Cohesion score 0.06293965198074787 - nodes in this community are weakly interconnected._
- **Why does `jMap()` connect `plCur` to `art.js`, `world.js`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Should `art.js` be split into smaller, more focused modules?**
  _Cohesion score 0.114880144730891 - nodes in this community are weakly interconnected._
- **Why does `jp()` connect `plCur` to `art.js`, `world.js`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Should `pixel.js` be split into smaller, more focused modules?**
  _Cohesion score 0.08272859216255443 - nodes in this community are weakly interconnected._