# Translation Progress Tracker

## Overall Status

| Metric | Value |
|--------|-------|
| Chinese source entries | **210** (Annals 74 + Biographies 66 + Treatises 30 + Commentary 21 + Tables 19) |
| English content files under `en/` | **210** |
| Remaining | **0** |
| Coverage | **100%** |
| Last Updated | 2026-12-25 |

Counts are taken from the file system, not from an earlier report. The English index is regenerated from disk by `node tools/gen_index_en.js` (writes `en/INDEX.md`), so the numbers above can be re-checked at any time.

## Translation Status by Category

| Category | Chinese | English | Status |
|----------|--------:|--------:|--------|
| Annals (编年) | 74 | 74 | ✅ Complete |
| Biographies (纪传) | 66 | 66 | ✅ Complete |
| Treatises (志) | 30 | 30 | ✅ Complete |
| Commentary (论) | 21 | 21 | ✅ Complete |
| Tables (表) | 19 | 19 | ✅ Complete |
| **Total** | **210** | **210** | ✅ Complete |

> All entries now have an English file; `en/INDEX.md` shows 210/0 pending.

### Annals (编年) by year

| Year | Chinese | English | Status |
|------|--------:|--------:|--------|
| 2017 | 1 | 1 | ✅ |
| 2018 | 3 | 3 | ✅ |
| 2019 | 6 | 6 | ✅ |
| 2020 | 1 | 1 | ✅ |
| 2021 | 5 | 5 | ✅ |
| 2022 | 9 | 9 | ✅ |
| 2023 | 11 | 11 | ✅ |
| 2024 | 12 | 12 | ✅ |
| 2025 | 13 | 13 | ✅ |
| 2026 | 13 | 13 | ✅ |
| **Total** | **74** | **74** | ✅ Complete |

### Biographies (纪传)

| Sub-category | Chinese | English | Status |
|--------------|--------:|--------:|--------|
| Chronicles (本纪) | 16 | 16 | ✅ |
| Lineages (世家) | 11 | 11 | ✅ |
| Biographies (列传) | 39 | 39 | ✅ |

English file names follow the established slugs: `biographies/companies/*_EN.md`, `biographies/families/*_EN.md`, `biographies/models/*_EN.md` (e.g. `Jensen_Huang_EN.md`, `Tencent_EN.md`, `Huawei_EN.md`, `Claude-3.5-Sonnet_EN.md`).

### Treatises (志) — 30/30 ✅
### Commentary (论) — 21/21 ✅
### Tables (表) — 19/19 ✅

## Batch completed 2026-12-25

Merged from the editorial branches: 3 person biographies (Dario-Daniela-Amodei, Ilya-Sutskever, Noam-Shazeer), the *People, institutions and collaboration* table, and updates to the figure genealogy table; 210 entries now all have an English file (+4).

## Batch completed 2026-12-24

This batch closed the gap left over from June (66/58/20/18/10):

| Category | Added on 2026-12-24 |
|----------|---------------------|
| Annals | `2023/01`, `2023/06`, `2023/08`, `2026/07`, `2026/08`, `2026/09`, `2026/10`, `2026/11`, `2026/12` |
| Treatises | 10 Agent-themed treatises: AI Agent ecosystem, Agent products & commercialization, China Agent ecosystem, personal Agent ecosystem, OpenClaw lobster wave, China terminal & vertical Agents, Agent marketing / testing / reliability, everything-becomes-an-Agent, Agent identity & credentials, Agent memory & state |
| Commentary | 3 late-2026 essays: AI academic dissemination, workflow internalization, AGI growth & R&D asset devaluation (`commentary/AI_Academic_Dissemination_EN.md`, `Workflow_Internalization_EN.md`, `AGI_Growth_and_RD_Asset_Devaluation_EN.md`) |
| Tables | 8 Agent-era tables: Agent development timeline, mainstream Agent products & commercialization, China Agent products & platforms, personal Agent products, China OpenClaw ecosystem, China terminal & vertical Agents, Agent reliability watch, knowledge base & Skill marketing-vs-operations reality |
| Biographies | Jensen Huang chronicle (`Jensen_Huang_EN.md`), plus the Tencent, Huawei and xAI chronicles (`Tencent_EN.md`, `Huawei_EN.md`, `xAI_EN.md`) and the Grok lineage (`families/Grok_EN.md`), with their entries in the README trees |

Documentation refreshed in the same pass:

- `en/README.md` — full re-translation of the current Chinese `README.md` (editorial v2.2, two main lines, OpenClaw, China / personal agents, runtime governance, source warning, updated directory trees, project status 74 / 63 / 30 / 21 / 18 = 206).
- `en/INDEX.md` — regenerated from disk by `node tools/gen_index_en.js` (210 articles: Annals 74 + Biographies 66 + Treatises 30 + Commentary 21 + Tables 19; 210 with an English file, 0 pending).

## Remaining gaps

None — all 210 entries have an English file.

Supporting documentation that still lags the Chinese source:

| Document | Status |
|----------|--------|
| `00_体例.md` (editorial guidelines v2.2) | `en/docs/00_Style_Guide_EN.md` is still the v2.0 text (2026-05-25); needs an update for the Agent main line and the five-layer evidence rules |
| `导读.md` (reading guide) | No English version yet |

## Terminology Decisions

- "编年" → "Annals"
- "纪传" → "Biographies"
- "志" → "Treatises"
- "论" → "Commentary"
- "表" → "Tables"
- "本纪" → "Chronicles"
- "世家" → "Lineages"
- "列传" → "Biographies" (individual models / technologies)
- "评曰" → "Commentary" / "the historian's verdict"

---

**Last Updated**: 2026-12-24
**Updated By**: 白面鸮 (Ptilopsis) — Data Validation & Format Compliance
