# Embodied Generalist Exam

[Visit the website](https://racingemperor.github.io/embodied-generalist-exam/)

The research website for **Embodied Generalist Exam**, a benchmark evaluating foundation models across 73 embodied tasks in six suites: manipulation and interaction, learning and adaptation, world modeling and reconstruction, policy training, navigation, and data collection.

## Features

- **Home:** benchmark introduction, task previews and an Overall leaderboard.
- **Task:** reference demonstrations and model recordings with camera and training-stage selection, plus searchable, filterable task cards with objectives, evaluation criteria and model results. Expand a model to inspect synchronized video, inputs, outputs and code.
- **Leaderboard:** a scrollable Overall/model explorer with camera flights to each model’s rocket, concentric score orbits and a rotatable geographic Earth and provider launch cities, plus sortable task scores and detailed model comparisons. Overall scores weight the six suites equally.
- **Report:** the research paper and project repository.
- **Contribute and Community:** proposal and contact channels.
- Responsive layouts, keyboard controls and light/dark themes.

Built with HTML, CSS and JavaScript, with no build step. Videos are hosted on [Hugging Face](https://huggingface.co/datasets/Embodied-Generalist-Exam/Embodied-Generalist-Exam-Video).

## Local preview

```sh
python -m http.server 4184 --bind 127.0.0.1
```

Open http://127.0.0.1:4184/. Run checks with:

```sh
node --test tests/*.test.cjs
```

Research code: [ALEXander22568/AI4Robot](https://github.com/ALEXander22568/AI4Robot).

## Published scores

The December 18, 2026 evaluation snapshot supplies task scores and outcomes for six models and a separate reference solution. `score-data.js` preserves missing scores as null; unknown trial counts and timings are omitted. Task and suite scores use the existing six-suite aggregation rule. Incomplete models remain unranked, and reference solutions never enter the model standings. Recordings and logs retain their existing sources; this score snapshot does not establish a matching evaluation run.
