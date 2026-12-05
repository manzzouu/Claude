# Third-party skills

Vendored from GitHub. To update, re-copy from the upstream repo.

| Skills | Source | Commit | License |
|---|---|---|---|
| `graphify` | https://github.com/Graphify-Labs/graphify (installed with `graphify install --project`, CLI from PyPI `graphifyy`) | b582ad4 | Apache-2.0 / MIT |
| `ponytail`, `ponytail-*` (6) | https://github.com/DietrichGebert/ponytail (`skills/`) | 96608e0 | MIT |
| `omni-*`, `cli-*`, `config-codex-cli` (45) | https://github.com/cheaper-inference/OmniRoute (`skills/`, its copy of ponytail skipped) | 3712be0d | MIT |

Notes:
- graphify's skill and hooks in `.claude/settings.json` need the `graphify` CLI: `uv tool install graphifyy`.
- OmniRoute skills drive an OmniRoute server/CLI (`npm i -g omniroute`); they do nothing without one running.
- Ponytail's always-on hooks (level persistence, subagent injection) come only with the plugin:
  `/plugin marketplace add DietrichGebert/ponytail` then `/plugin install ponytail@ponytail`.

## Design & animation skills (added for the Nashmi Ammiyah app)

| Skills | Source | Commit | License |
|---|---|---|---|
| `frontend-design` | https://github.com/anthropics/skills (`skills/frontend-design`) | c82f95b | Apache-2.0 |
| `impeccable` | https://github.com/pbakaus/impeccable (SKILL.md + `reference/` only) | fd00b34 | Apache-2.0 |
| `ui-ux-pro-max` | https://github.com/nextlevelbuilder/ui-ux-pro-max-skill (tests removed) | d13dcbe | MIT |
| `taste-skill` | https://github.com/Leonxlnx/taste-skill | 952435f | MIT |
| `web-design-guidelines` | https://github.com/vercel-labs/agent-skills (`.zip` removed) | 5a37a63 | MIT (per repo) |
| `animate`, `gestures`, `choreograph`, `emil-design-eng`, `animation-performance`, `find-animation-opportunities`, `improve-animations`, `review-animations`, `pick-ui-library`, `apple-design` | Emil Kowalski's skills repo | f2a50de | MIT |
| lemo-opuscar | [lemomo-ai/lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar) | 439b98a | MIT (code) + CC BY-NC 4.0 (STYLE.md guides), © SecondFirst Pty Ltd t/a LemoLab, by Lemomo |

Notes:
- `impeccable`'s `scripts/` folder was **not** copied: its launcher downloads a prebuilt binary. SKILL.md still mentions `scripts/impeccable`; those commands won't run here, the design guidance in `reference/` does.
- `web-design-guidelines` fetches the latest rules with curl when asked to update itself; otherwise it works offline.
- `ui-ux-pro-max` search scripts are local Python over bundled CSVs (no network).

- `lemo-opuscar`: only `SKILL.md`, `scripts/setup.sh` and six style guides (`styles-ref/`: paper-popup, midcentury-toon, isometric-picture-book, pixel-rpg, map-explainer, tilt-shift) were copied, for art direction. The full film library (257 MB) is not vendored; `setup.sh` clones it to `~/lemo-opuscar` on first use. The style guides are CC BY-NC 4.0: non-commercial use with credit.
