# Nederlands · Dutch branch of Jianmu

This branch contains daily Dutch lessons, progressing from A1+ to A2 civic integration and KNM (target March 2027), then B1 and NT2 Staatsexamen Programma II B2 (target end of 2027).

Open [the Dutch homepage](../../modules/language/dutch/) to navigate lessons.

Each lesson is standalone HTML. Quiz answers and activity progress are stored in browser localStorage, not transmitted to GitHub. Original listening transcripts are independent from third-party audio resources. The GitHub Pages site can be published from the repository main branch root, at https://kkkallio.github.io/Jianmu/.

Jianmu is a learning world tree: languages and subjects form branches, lessons form leaves.

## On-demand publication

Ask Codex in the Jianmu project to create a Dutch lesson. Codex follows the
[Jianmu skill](../../skills/jianmu/SKILL.md), validates the lesson, and pushes
the lesson, catalog, navigation and covers to `main`. A push with those files
triggers the [GitHub Pages deployment](../../.github/workflows/pages.yml).
There is no daily schedule.

For partial source material, use `scripts/lesson-sources/day-NNN.json`.
Provide `dialogue` as an array of objects with `speaker` and `nl`, `reading`
as an array of Dutch paragraphs, and speaking or writing intent as plain text.
