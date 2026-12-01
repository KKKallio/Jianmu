# Nederlands · Dutch branch of Jianmu

This branch contains daily Dutch lessons, progressing from A1+ to A2 civic integration and KNM (target March 2027), then B1 and NT2 Staatsexamen Programma II B2 (target end of 2027).

Open [the Dutch homepage](../../modules/language/dutch/) to navigate lessons.

Each lesson is standalone HTML. Quiz answers and activity progress are stored in browser localStorage, not transmitted to GitHub. Original listening transcripts are independent from third-party audio resources. The GitHub Pages site can be published from the repository main branch root, at https://kkkallio.github.io/Jianmu/.

Jianmu is a learning world tree: languages and subjects form branches, lessons form leaves.

## Daily publication

The [daily publication workflow](../../.github/workflows/dutch-daily.yml) targets 07:00
Europe/Amsterdam. GitHub can delay scheduled runs. It uses the repository Actions secret
`OPENAI_API_KEY` and the current [Jianmu skill](../../skills/jianmu/SKILL.md).
Lessons, the catalog, and both covers are committed to `main` together. The workflow
then deploys GitHub Pages and verifies the public lesson, navigation, and PNG. See the
Actions run summary for the lesson link, vocabulary audit, and deployment result.

To retry, rerun the failed workflow or use **Run workflow** on `main` with the original
Amsterdam date. If that date already has a lesson, the workflow reuses it and verifies
deployment without generating another. To supply original lesson material, add
`scripts/lesson-sources/day-NNN.json` before the scheduled run. Provide `dialogue`
as an array of objects with `speaker` and `nl`, `reading` as an array of Dutch
paragraphs, and any writing or speaking intent as plain text fields.

Complete lessons in `scripts/authored-lessons/day-NNN.json` take priority and
publish without an OpenAI API call. The workflow still validates them against the
current course. When the next numbered draft is absent, the workflow generates
the lesson using `OPENAI_API_KEY`. An additional 07:23 Europe/Amsterdam run catches missed
preferred slots, while the Amsterdam date marker prevents double publication.
