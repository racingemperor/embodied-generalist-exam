# Embodied Generalist Exam

[Visit the website](https://racingemperor.github.io/embodied-generalist-exam/)

The research website for **Embodied Generalist Exam**, a benchmark evaluating foundation models across 73 embodied tasks in six suites: manipulation and interaction, learning and adaptation, world modeling and reconstruction, policy training, navigation, and data collection.

## Features

- **Home:** benchmark introduction, task previews and an Overall leaderboard.
- **Task:** demonstrations from the highest-scoring reference or model, plus searchable task cards with objectives, evaluation criteria and model results. Expand a model to inspect its recordings and synchronized inputs, outputs and code where available.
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

The December 25, 2026 evaluation snapshot supplies task scores and outcomes for six models and a separate reference solution. `score-data.js` preserves missing scores as null; unknown trial counts and timings are omitted. Overall weights the six suites equally. Incomplete models remain unranked, and reference solutions never enter model standings. Task demonstrations show simulator footage from a top-scoring source, preferring reference footage in a tie. Individual attempt scores select the demonstration when available within that source; the score shown with the video is the task score. The Home wall uses short, silent excerpts from the same footage.
