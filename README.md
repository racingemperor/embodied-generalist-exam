# Embodied Generalist Exam — research website

Live: https://racingemperor.github.io/embodied-generalist-exam/

English static website for 73 independent tasks in the [December 3 release](https://github.com/ALEXander22568/AI4Robot/tree/d5e0c5c31ace568758e12b27f4d568b3cc6a972f). The directory and each task specification are pinned to this source revision. No framework or build step is required.

## Task catalog

| Suite | Tasks | Count |
|---|---|---:|
| A · Embodied manipulation and interaction | A01–A16 | 16 |
| B · Embodied learning and adaptation | B01–B10 | 10 |
| C · World modeling and scene reconstruction | C01–C30 | 30 |
| D · Robot policy training | D01–D10 | 10 |
| E · Embodied navigation and spatial understanding | E01–E02 | 2 |
| F · Embodied data collection and experiment management | F01–F05 | 5 |

There are 235 main evaluation instances and 31 separate control/supplementary instances. Tasks are independent; the release name containing “70” does not override its 73-task manifest. Definitions follow individual TASK.md specifications where summary names differ (for example A10 is retrieval through a doorway).

## Pages and interaction

- Home: flowing task wall, benchmark scale, paper information, News, overview video position, introduction, compact Overall board and Citation.
- Task: six consecutive image-card grids with no pagination. Category, embodiment/scene, delivery-mode filters and search intersect. Each task opens in a centered floating window with title/objective, demonstration position, facts, model rows, completion criteria, task input, evidence positions and a source link. Budgets and scoring breakdowns are included where specified.
- Leaderboard: News, the existing interactive Earth/rocket scene, an eight-model score list, scope filters, sortable 73-task score table and model details. Incomplete results have no rank or rocket position. Each task in a model detail can expand its synchronized recording.
- Report: one paper entry. Contribute: short task/method/model proposal links to racingemperor@outlook.com. Community: WeChat/QQ QR image positions and repository contact.

The header groups the title, Code, inactive Datasets and Community on the left; Home, Task, Leaderboard, Report and Contribute are primary pages. No secondary tabs are mounted. Lato typography, soft corners and a persistent light/dark theme are retained. Card animations, video wall and scroll reveals respect reduced motion. Dialog close restores focus and pauses playback.

## Scores and evidence

The active report is ege-2026-12-03. Average main layouts within each task, then tasks within each suite, then average the six suite scores equally. A filtered scope uses equal weights for its represented suites. Complete selected-task coverage is required; missing results remain null, never zero. Measured zero remains 0.0, and ties share a rank. The report schema stores normalized task means as score_sum / trials; display values are 0–100 points. A supplied Overall field does not override the new aggregation.

The eight-model roster keeps names, harnesses and local official logos. No scores or recordings for the new protocol have been supplied: public views show empty score tracks and dashes. Even old data=demo links resolve to the active report. No synthetic scores, model trace previews or release-wait notices are generated for this catalog.

legacy-tasks.js, manuscript-results.js and gpt6-results.js preserve the former 22-task directory and evidence unchanged. Main public pages do not load these files. Old T-task links resolve by semantic task or suite; original recording URLs cannot attach a historical video to a new protocol. The separate historical stellar design studies use the historical catalog explicitly. Their source results are not part of the current leaderboard.

TaskReplay retains the existing compact model rows and synchronized video/input/output/code interface. Only recorded messages at or before the playhead are visible. Red input marks and blue output marks share a seekable timeline; keyboard and step controls distinguish messages with equal timestamps. Long text scrolls within fixed areas. Only one model expands at once. Video positions are retained while navigating; closing or changing players pauses the old video. A missing recording leaves an empty state without invented messages. Representative demonstrations and the Home wall reuse videos from the active report when supplied; currently both retain their media positions and concept illustrations.

Video binaries stay in the [Hugging Face dataset](https://huggingface.co/datasets/racingemperor/embodied-generalist-exam-videos). The repository keeps code, records and lightweight images; .gitignore excludes video files. Do not copy research archives, credentials, progress records or QA images into the website repository.

## Scene budgets

The Earth scene keeps forests, grass, rivers, ocean, snowy mountains, clouds, atmosphere and solar orbits. Score progress is linear from Earth at 0 to Neptune at 100; the Moon uses an Earth-centered orbit. Model flights appear only with ranked scores. Pointer parallax, bounded drag, arrow keys and a non-WebGL fallback are retained.

Instanced terrain and shared rocket geometry reduce draw calls. Drawing buffers are capped at 1.3 million pixels (750,000 on smaller/constrained devices); idle rendering budgets 30 fps and interaction 60 fps. Rendering pauses offscreen, in hidden tabs and behind a model dialog. Reduced motion renders on demand. Filtering updates trajectory buffers; sorting reuses the scene. Disposal releases geometry, materials, textures and the WebGL context. Local Three.js and its MIT license remain in assets/vendor.

## Develop and publish

    python -m http.server 4184 --bind 127.0.0.1
    node --test tests/*.test.cjs

Check Task filters, floating details, score gaps, desktop/mobile layout and current/historical isolation before publication. tests/catalog-73.test.cjs covers the release ranges, counts, instance totals, filters, empty results and equal-category aggregation. Legacy tests explicitly load legacy-tasks.js to protect historical report/replay behavior.

site.js owns navigation and compatibility; tasks.js owns the catalog; task-filters.js owns shared scope; app.js owns Home/gallery/details; results.js validates and summarizes; leaderboard.js and lab.js own tables/model details; task-replay.js owns synchronized recordings. illustrations.js provides original concept images. The website never executes robot programs or handles provider credentials. Public score import is disabled.

Publish only this website directory. GitHub Pages serves the root of codex/website-publication in racingemperor/embodied-generalist-exam.
