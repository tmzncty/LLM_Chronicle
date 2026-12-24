# LLM Chronicle Translation Project — Progress Summary

**Date**: 2026-12-24  
**Project Lead**: 凯尔希 (Kal'tsit)  
**Status**: Complete — 206 of 206 entries translated (100%)

---

## Executive Summary

The English mirror under `en/` now tracks the Chinese source almost entry for entry. As of 2026-12-24 the Chinese book holds **206 entries**, and **206** English content files are on disk; **0** remain.

All counts below are read from the file system and can be re-derived at any time:

- `node tools/gen_index_en.js` regenerates `en/INDEX.md` from the `en/` tree (206 articles; pending entries marked †).
- `node tools/gen_index.js` regenerates the Chinese `INDEX.md`.

The `en/INDEX.md` and `en/README.md` from June (172 articles, editorial v2.0, annals only through 2026/06) have both been replaced.

## Current Status by Category

| Category | Chinese | English | Pending |
|----------|--------:|--------:|---------|
| Annals (编年) | 74 | 74 | — |
| Biographies (纪传) | 63 | 63 | — |
| — Chronicles (本纪) | 16 | 16 | — |
| — Lineages (世家) | 11 | 11 | — |
| — Biographies (列传) | 36 | 36 | — |
| Treatises (志) | 30 | 30 | — |
| Commentary (论) | 21 | 21 | — |
| Tables (表) | 18 | 18 | — |
| **Total** | **206** | **206** | **0** |

Coverage: **100%**.

### Annals by year

| Year | Chinese | English |
|------|--------:|--------:|
| 2017 | 1 | 1 |
| 2018 | 3 | 3 |
| 2019 | 6 | 6 |
| 2020 | 1 | 1 |
| 2021 | 5 | 5 |
| 2022 | 9 | 9 |
| 2023 | 11 | 11 |
| 2024 | 12 | 12 |
| 2025 | 13 | 13 |
| 2026 | 13 | 13 |

## What the 2026-12-24 pass added

The June snapshot stopped at 66 annals / 58 biographies / 20 treatises / 18 commentary / 10 tables. The 2026-12-24 pass brought the mirror up to the current Chinese state:

| Category | Filled in on 2026-12-24 |
|----------|--------------------------|
| Annals | `2023/01`, `2023/06`, `2023/08`, `2026/07` – `2026/12` |
| Treatises | 10 Agent-themed treatises: AI Agent ecosystem, Agent products & commercialization, China Agent ecosystem, personal Agent ecosystem, OpenClaw lobster wave, China terminal & vertical Agents, Agent marketing / testing / reliability, everything-becomes-an-Agent, Agent identity & credentials, Agent memory & state |
| Commentary | 3 late-2026 essays: AI academic dissemination, workflow internalization, AGI growth & R&D asset devaluation |
| Tables | 8 Agent-era tables: Agent development timeline, mainstream Agent products & commercialization, China Agent products & platforms, personal Agent products, China OpenClaw ecosystem, China terminal & vertical Agents, Agent reliability watch, knowledge base & Skill marketing-vs-operations reality |
| Biographies | Jensen Huang chronicle (`companies/Jensen_Huang_EN.md`), Tencent chronicle (`companies/Tencent_EN.md`), Huawei chronicle (`companies/Huawei_EN.md`), xAI chronicle (`companies/xAI_EN.md`), Grok lineage (`families/Grok_EN.md`) |

Documentation rewritten or regenerated in the same pass:

| File | What changed |
|------|--------------|
| `en/README.md` | Full re-translation of the current Chinese `README.md` — editorial v2.2, two main lines, OpenClaw, China / personal agents, runtime governance, source warning, current directory trees (74 annals + 63 biographies), project status 74 / 63 / 30 / 21 / 18 = 206 |
| `en/INDEX.md` | Regenerated from disk by `tools/gen_index_en.js` (was the 2026-06-20 172-article version); five sections, 206 articles, 0 pending |
| `en/progress-tracker.md` | Rewritten from disk counts (was showing the June 175/175 state) |
| `tools/gen_index_en.js` | New, pure Node.js; scans `en/`, maps Chinese file names to English slugs, extracts `📖 See also` / `See also` references, stable output for a given `--date` |

## Directory Structure

```
en/
├── README.md                 English README (2026-12-24)
├── INDEX.md                  Cross-reference index, regenerated from disk
├── progress-tracker.md       This project's live status
├── TRANSLATION_SUMMARY.md    This summary
├── docs/
│   └── 00_Style_Guide_EN.md  Editorial guidelines (still v2.0; Chinese source is v2.2)
├── annals/
│   ├── 2017/ … 2026/         <YYYY>/<MM>_EN.md (73 files)
├── biographies/
│   ├── companies/            15 files (本纪 → Chronicles)
│   ├── families/             10 files (世家 → Lineages)
│   └── models/               36 files (列传 → Biographies)
├── treatises/                30 files (志)
├── commentary/               21 files (论)
└── tables/                   18 files (表)
```

## Remaining Work

### Content gap (0)

None — all 206 entries have an English file.

### Supporting documentation

| Document | Status |
|----------|--------|
| `en/docs/00_Style_Guide_EN.md` | Still editorial v2.0 (2026-05-25). Needs the v2.2 changes: Agent main line, five-layer evidence rules, `sources/` archiving, "vendor claims ≠ stable availability" |
| `导读.md` | No English version yet |

## Translation Standards

### Terminology

| Chinese | English | Notes |
|---------|---------|-------|
| 编年 | Annals | Chronological records |
| 纪传 | Biographies | Collective name for the biography section |
| 志 | Treatises | Thematic articles |
| 论 | Commentary | Analysis pieces |
| 表 | Tables | Reference tables |
| 本纪 | Chronicles | Company / figure histories |
| 世家 | Lineages | Model family histories |
| 列传 | Biographies | Individual model / technology histories |
| 评曰 | Commentary / the historian's verdict | Analysis sections |

### Style decisions

1. **Headers** — sentence case for English headings.
2. **Technical terms** — kept in English (Transformer, BERT, GPT, RLHF).
3. **Chinese names** — preserved on first mention with the English rendering in parentheses.
4. **Cross-references** — mapped to the English file names where they exist; `en/INDEX.md` keeps the English wording found in the body text (e.g. "The GPT Lineage", "Treatise: The AI Agent Ecosystem").
5. **Footnotes** — original URLs preserved.
6. **Tables** — headers translated, technical data unchanged.

## Files for Reference

| Document | Purpose |
|----------|---------|
| `translation-project-plan.md` | Overall project plan |
| `translation-style-guide.md` | Translation standards |
| `translation-tasks.md` | Task assignments |
| `en/progress-tracker.md` | Live progress by category |
| `en/TRANSLATION_SUMMARY.md` | This summary |
| `tools/gen_index_en.js` | Regenerates `en/INDEX.md` from disk |

---

**Report Generated**: 2026-12-24  
**Contact**: 凯尔希 (Kal'tsit) — Project Director
