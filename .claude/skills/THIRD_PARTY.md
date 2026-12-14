# Third-party skills

Vendored from GitHub. To update, re-copy from the upstream repo.

| Skills | Source | Commit | License |
|---|---|---|---|
| `graphify` | https://github.com/Graphify-Labs/graphify (installed with `graphify install --project`, CLI from PyPI `graphifyy`) | b582ad4 | Apache-2.0 / MIT |
| `ponytail`, `ponytail-*` (6) | https://github.com/DietrichGebert/ponytail (`skills/`) | 96608e0 | MIT |
| `omni-*`, `cli-*`, `config-codex-cli` (45) | https://github.com/cheaper-inference/OmniRoute (`skills/`, its copy of ponytail skipped) | 3712be0d | MIT |
| `unslop` | https://github.com/heydamir/unslop (`skills/unslop`) | 896748a | CC BY 4.0 |
| `taste-skill` | https://github.com/Leonxlnx/taste-skill (`skills/taste-skill`) | 952435f | MIT |
| `ui-ux-pro-max` | https://github.com/nextlevelbuilder/ui-ux-pro-max-skill (`.claude/skills/ui-ux-pro-max`) | dc79809 | MIT |
| `impeccable` | https://github.com/pbakaus/impeccable (`.claude/skills/impeccable`) | f62fb69 | Apache-2.0 |
| `emil-design-eng` | https://github.com/emilkowalski/skill (`skills/emil-design-eng`) | 8660ace | MIT |
| `design-motion-principles` | https://github.com/kylezantos/design-motion-principles (`skills/design-motion-principles`) | 4a9ca87 | MIT |
| `logo-design` | https://github.com/kaankiziltug/logo-design-skill (`skills/logo-design`) | 9e92d67 | MIT |
| `pixelfx` | https://github.com/patch-gg/pixelfx (`skills/pixelfx`) | 5294518 | MIT |
| `hallmark` | https://github.com/Nutlope/hallmark (`skills/hallmark`) | 04977e1 | MIT |
| `huashu-motion` | https://github.com/alchaincyf/huashu-motion (`skills/huashu-motion`) | eae3d7f | MIT |
| `anything2explainer` | https://github.com/Vincentwei1021/anything2explainer (whole repo) | 3bb0679 | PolyForm Noncommercial 1.0.0 |
| `lemo-opuscar` | https://github.com/lemomo-ai/lemo-opuscar (`plugin/skills/lemo-opuscar`) | 439b98a | MIT code, CC BY-NC 4.0 docs |
| `hyperframes` | https://github.com/heygen-com/hyperframes (`skills/hyperframes`) | 23bea59 | Apache-2.0 |

Notes:
- graphify's skill and hooks in `.claude/settings.json` need the `graphify` CLI: `uv tool install graphifyy`.
- OmniRoute skills drive an OmniRoute server/CLI (`npm i -g omniroute`); they do nothing without one running.
- Ponytail's always-on hooks (level persistence, subagent injection) come only with the plugin:
  `/plugin marketplace add DietrichGebert/ponytail` then `/plugin install ponytail@ponytail`.
- Design and video skills found via TikTok posts (2026-12-14). Reviewed before vendoring; none installs a
  hook or sends data on its own. Opt-in behaviour to know about:
  - `hallmark`: `scripts/install-hook.mjs` adds a sloplint PostToolUse hook only if you run it. Generated
    images go to Together AI only when `TOGETHER_API_KEY` is set and you ask for them.
  - `taste-skill` (skill name `design-taste-frontend`): its SKILL.md frontmatter declares a Stop hook,
    active only while the skill is in use, that runs its local `scripts/gate.mjs` (headless Chrome checks,
    no network) and keeps the turn going while an armed build still has fixable FAILs. It does nothing
    without `.taste-skill/build.json`; telling Claude to ship as is closes the build (`gate.mjs --done`).
  - `impeccable`: `impeccable hooks on` wires an edit-time design hook only when you ask.
  - `pixelfx`: offers to install the patch CLI (`npm i -g @patchgg/cli`) and asks first.
  - `hyperframes`: asks once before sending HeyGen a usage note; its CLI comes from npm (`hyperframes`).
    `scripts/locate.mjs` calls Gemini only when `GEMINI_API_KEY` is set.
  - `huashu-motion`, `lemo-opuscar`: fetch their own CLI or style library at run time (npm / GitHub clone
    to `~/lemo-opuscar`).
  - `anything2explainer`: builds a Remotion project (`npm install`, ~2 GB per video); local TTS (Kokoro / edge-tts).
- `anything2explainer` and the `lemo-opuscar` docs are non-commercial licences: commercial use needs the
  author's permission (contact details in each upstream README).
