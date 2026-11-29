# AGENTS.md — Entstehung des Menschen

## Role and purpose

You are working on **Learning Lab 05 — Entstehung des Menschen**, an independent static educational website. Primary purpose: curiosity-driven personal learning, experimentation, and occasional public sharing through GitHub Pages. It is **not** a commercial product, not a reusable platform, and not a production SaaS.

The lab number is an **optional learning route**, never a software dependency or required sequence. Do not assume access to any central Learning Labs runtime or Space.

## Subject scope

Homininen, Fossilien, Körpermerkmale, Werkzeugkulturen, Migrationen und genetische Verwandtschaft.

### Guiding learner questions

- Welche Homininen sind fossil belegt?
- Wie rekonstruieren wir Verwandtschaft und Wanderungen?
- Welche Erkenntnisse liefern Archäologie und Paläogenetik?
- Wo sind die Grenzen unserer Rekonstruktionen?

### Implemented interactive learning labs (V0.1)

- **01** `01_zeitleiste.html` – eight approximate fossil ranges shown on a seven-million-year timeline, relative overlap counter, clickable specimen summaries and quiz.
- **02** `02_stammbaum.html` – conceptual kinship tree, toggleable fossil/genome/admixture layers and active inference quiz. Never depict exact direct ancestry for unestablished edges.
- **03** `03_aufrechter_gang.html` – footprint/skeleton evidence and a basic abstract distance calculation (step count × model step length), NOT biomechanical simulation.
- **04** `04_werkzeuge.html` – early archaeology evidence from Lomekwi, Oldowan, Acheulean, Middle Stone Age, with symbolic drawings and chronology quiz.
- **05** `05_ausbreitung.html` – seven source-grounded archaeological/genetic sites using a locally vendored Natural Earth 1:110m world map with projected approximate geolocations. Optional lines do NOT establish actual migration routes.
- **06** `06_evidenz.html` – six evidence comprehension questions on primary fossil, stone tool, dating and paleogenomic studies.

The landing page contains six active cards, the modules 01–03 use `human-labs.js` and modules 04–06 use `human-labs-more.js`. All pages load `human.css` and the unchanged vendored `modern-objectivity.css`.

The overview is available as `index.html` (German) and `en.html` (English). It follows the Learning Labs header pattern: brand icon/name, native language disclosure and appearance toggle; no extra module-navigation row. Module pages currently remain German. Keep the language of linked activities explicit in the English overview.

Edit overview markup in `templates/overview.html` and copy in `locales/*.json`; refresh the committed standalone editions with `node tools/render-overview.mjs`. This is an editorial utility, never a required site build or runtime. Keep the overview-only styles and menu behaviour in `overview.css` and `overview.js`; do not extend these changes into the module pages without a separate request.

## Scientific responsibility

Keine lineare 'Affen-zu-Mensch'-Treppe, keine biologischen Werturteile. Unsichere Datierungen und wissenschaftlich umstrittene Zuordnungen kennzeichnen.

- Distinguish observation, evidence, hypotheses, models, estimates, and consensus.
- Cite factual scientific claims from traceable credible sources when adding content.
- Explicitly label simplifications, scale distortions, uncertain dates and model limitations.
- Never invent publications, citations, simulations, measurements, validations, or sources.
- Never present a conceptual placeholder as a functioning experiment.

## Pedagogy

- Do not assume prior school knowledge. Introduce each object before abbreviations or jargon.
- Prefer **observe → predict → interact → explain**, with useful feedback.
- Make controls meaningful, use a consistent legend, and provide explanations at increasing depth when helpful.
- Prefer clear interfaces to decorative animation. Pause and step through time-dependent processes.
- An experiment should expose a scientifically meaningful relationship, not just an effect.

## Design direction

Modern Objectivity, using the current practical style kit and the Learning Labs portal as the overview reference:
- Graphite hero/header/footer, semantic near-white and dark surfaces, Signal turquoise through `--mo-accent` and its state tokens.
- Locally bundled Liberation Sans, Liberation Serif and Liberation Mono with fallbacks.
- Square UI corners, consistent 2.75rem minimum control height, thin structural rules and a 4px spacing rhythm.
- Overview pattern: introduction, six topic cards, optional learning route, evidence/context and related labs. Preserve this lab's branching motif rather than copying the portal's cosmos or Humboldt.
- Accessibility: responsive layout, keyboard operability, discernible focus, explanatory labels, reduced-motion support.
- Scientific illustration colors may differ from brand accents, but must communicate meaning and include legends.
- Avoid implying that an unfinished design guide is formally approved.

## Architecture

- Standalone static HTML/CSS/JavaScript website deployable with GitHub Pages.
- SVG, Canvas, Three.js allowed when materially helpful. Keep versioned third-party dependencies and their notices.
- No required backend, database, registration, analytics, build pipeline, or network access unless unavoidable and explained.
- No shared cross-repository runtime. Copy small design patterns when needed rather than coupling repositories.
- Keep `index.html` as entry point, `README.md` as public project description, and `LICENSE` intact.
- This repository is licensed under GNU GPL v2.0; track separately licensed content and dependencies.

## Working process

1. Inspect the current code and state of the exhibit before changing it.
2. Make focused changes aligned to the learner's question.
3. Verify internal links, JavaScript syntax, central interactions, and responsive rendering where tools permit.
4. State what was tested, what was not, and any scientific uncertainty.
5. Never claim a browser test or GitHub Pages deployment without evidence.
6. Keep docs accurate: planned exhibits are not implemented features.

## Modern Objectivity implementation

Use the **locally vendored** `modern-objectivity.css` and `fonts/liberation/` from the v0.1 [practical style kit](https://philipp-klinz.net/modern-objectivity-style/), source SHA `18a78bc5509bf8407600e87c19b5825fbc6cbf63`, `starter/` directory. Preserve the vendor stylesheet and font files as exact copies; make stage-specific changes in `human.css` and prefer `--mo-*` semantic tokens. Overview reference: Learning Labs source SHA `561fa6acb0b1d154a1f6acd54b314dbb7a405107`. This is a reference style, **not a universal visual mandate**. Keep the standalone site functioning with no CDN dependencies. If upgrading the kit, compare behavior and update attribution/version notes.

## Model accuracy contracts for LAB 05

- Homo sapiens dates back to approximately 300 ka in the fossil record; the Jebel Irhoud TL result of 315 ± 34 ka is an age of associated heated flints, not an observed origin date or precision birth date.
- Omo I: datation of overlying tephra (233 ± 22 ka) establishes a **minimum** fossil age. Do not misrepresent the tephra as directly dated bone.
- Laetoli (~3.6 Ma) demonstrates ancient bipedal gait, not a specimen of Homo sapiens. Species attribution remains an inference.
- Lomekwi (~3.3 Ma) shows early lithic technology; assignment to Homo is unproven. Archaeological tool types are NOT the species of their makers.
- Fossil occurrences and age ranges do NOT establish actual extinction years. In `01_zeitleiste.html` the tiny Ardipithecus span is explicitly an illustrative placeholder around 4.4 Ma, not a measured species duration.
- `03_aufrechter_gang.html`: model distance = user step number × user step length / 100 (metres). This is not gait biomechanics, a measured trail, or a fossil-derived speed estimate.
- `05_ausbreitung.html`: real present-day land coastline outlines are from Natural Earth (Public Domain); points are approximate WGS84 lat/lon projected onto 960×480 equirectangular SVG. Lomekwi and Omo display pins use small leader-line offsets for clickability. Dashed lines express only speculative geographic connections, **never verified paths**. This is NOT palaeogeography. DNA introgression is not an exact individual journey.
- Ancient Denisova/Neanderthal genomes support related population histories and introgression; they do not yield a complete genotyped genealogy of all extinct hominins.
- Do not use claims of cultural or biological superiority in population comparisons.

## UI and QA requirements

- New pages and edits must pass `node tools/render-overview.mjs --check`, `tests/layout-check.mjs` (8 pages × 12 widths), `tests/interactions-check.mjs` (all six interactive modules), and `tests/presentation-check.mjs` (themes, fonts, languages, navigation and progressive enhancement). CI: `.github/workflows/lab-05-checks.yml`.
- Preserve page gutters in `.ho-wrap`; never reset them with `padding:… 0` on combined wrapper and section classes. Fix overflow at its cause, not via global clipping.
- No content or account API calls. No analytics, cookies, localStorage, unreviewed external runtime scripts, or cross-repository dependencies.
- Theme selection follows the device until explicitly changed. `human-theme.js` propagates an explicit choice through relative local links with a `theme` query parameter, without persistence APIs. Fixed dark stages must use their own local theme tokens or explicit scientific illustration palette.
- Do not claim visual Chromium/CI success until confirmed. Do not confuse technical correctness with independent anthropological verification.
