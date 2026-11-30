---
name: jianmu
description: Maintain and extend the Jianmu bilingual multi-subject learning website and interactive language lessons.
---

# 建木 · Jianmu

Repository: `KKKallio/Jianmu`  
Website: https://kkkallio.github.io/Jianmu/

## Principles
- Treat Jianmu as a multi-subject learning record, not a language-only site.
- Chinese first, English second in interface and explanatory text; Dutch remains Dutch in lesson passages and questions.
- Homepage displays only the original Chinese title 《山海经·海内经》 and original Chinese quotation, without translation or interpretive commentary: “有木，青叶紫茎，玄华黄实，名曰建木，百仞无枝，有九欘，下有九枸，其实如麻，其叶如芒。大皞爰过，黄帝所为。”
- Use the distinct branchless Jianmu icon in a muted Morandi palette inspired by the original description 青叶紫茎，玄华黄实: sage green leaves `#829B8C`, dusty mauve-purple stem `#97849F`, charcoal-dark flower `#48434B`, and ochre-gold fruit `#C5AC76`. Do not introduce branches as a visual or organizational metaphor.
- Keep the entire website and future social-sharing cover designs in a coherent low-saturation Morandi palette: warm ivory backgrounds, warm charcoal text, muted lavender accents, sage progress indicators, and soft neutral borders. Maintain readable contrast in light and dark modes; avoid saturated decorative colors except semantic elements such as the authentic Netherlands flag.
- The top-left brand on Jianmu pages links to the Jianmu homepage (not the personal site). Display progress as 从 0 到 B2 · From 0 to B2. Main navigation shows module names only; use sticky subnavigation for language context and a sticky lesson title/progress bar.
- Keep responsive styling, dark mode, and shared assets. Do not display suggested study times.

## Paths
```text
index.html
assets/site.css
assets/jianmu.svg
assets/lesson-cards.js
modules/language/index.html
modules/language/dutch/index.html
modules/language/dutch/lessons/day-NNN.html
```
**Always use three-digit day filenames** (`day-001.html` through `day-999.html`) and display `Day 001` etc. Update course index and prev/next links. In lesson content, omit references to other lesson days, including in explanations, review prompts and audit notes. Keep course navigation links. Preserve redirects from older `day-NN.html` links. Do not change existing localStorage keys without migration.

## Mandatory vocabulary deduplication before publishing a lesson
- **Before generating or committing any new Day N lesson**, inspect the vocabulary arrays in **every previously published** `modules/language/dutch/lessons/day-001.html` through `day-(N-1).html`, not merely the preceding day or the scheduled lesson summary. Build a cumulative vocabulary inventory with each Dutch headword, English gloss, first-introduced day and all subsequent appearances. Compare new entries against the full inventory and against other entries in the new lesson.
- Normalize for duplicate detection: trim whitespace, lowercase for matching, normalize Unicode, strip `de/het` for noun-lemma comparison while retaining article information, and compare verb infinitives separately from their semicolon-delimited conjugation forms. Treat identical lemmas, spelling variants, and obvious inflected versions as potential duplicates; manually review ambiguous homographs and different senses instead of automatically deleting them.
- **Do not present a previously introduced item as new vocabulary.** Replace unintended repeats with genuinely new, topic-relevant vocabulary at the appropriate CEFR level. Use previously introduced words naturally in passages and exercises. Keep review-word labels, review-word lists, source day numbers and deduplication notes out of lesson HTML. Record intentional reuse and its original day in the publication audit.
- Also check repeated **lesson themes and communicative tasks** against earlier days: revisit a domain only when the new task or proficiency demand clearly progresses, not by reusing essentially the same beginner scenario.
- Record the deduplication result when publishing: number of genuinely new entries, number of deliberately reviewed entries, and any unresolved duplicate candidates. If a previous lesson cannot be accessed or its vocabulary cannot be parsed, **state that the audit is incomplete** rather than claiming full deduplication; retrieve and inspect the missing lesson before declaring the check complete.
- Apply the same audit when revising existing lessons, particularly consecutive lessons that share a domain. Verify the resulting Quizlet export, flashcards and displayed word count reflect the audited inventory.

## Daily lesson: eight sections
1. **词汇 · Vocabulary**: centered flip card with ← ⟳ → and a speaker-icon-only pronunciation button (with accessible label) for the Dutch side using shared Dutch audio playback (online audio first, native `nl-NL` voice fallback, with clear error messages); numeric counter `2/20` only; Quizlet button at top-right of section heading; the vocabulary section contains only the heading, flip card and its controls (including pronunciation, counter and Quizlet export). Keep word lists, collocation panels and explanatory notes out of this section. Export Dutch<TAB>English, one per line; nouns with `de/het`; verbs as `infinitive; past tense; past participle`.
2. **语法 · Grammar**: list topics with simple numbered labels, not heavy black headings; include telling time here, not in vocabulary; bilingual explanations, natural Dutch examples, interactive exercises. Number topics **exactly once** using the shared CSS `.grammar-topic::before` counter. Never include a hard-coded number in the topic text. The numbered label and its entire concise grammar-point title (including bilingual title translations) must stay **on the same line**; never use `<br>` inside `.grammar-topic`. Do not split a topic title into separate rows.
3. **听力 · Listening**: original dialogue, full hideable transcript, comprehension, free external listening links. Label audio sources accurately; never imply external audio matches the original transcript.
4. **口语 · Speaking**: use separate task-switch buttons when multiple tasks exist; provide example responses, labeled 示例 · Example (never Model); do not show a manual speaking-completion button.
5. **阅读 · Reading**: coherent Dutch text, bilingual expression notes, comprehension.
6. **写作 · Writing**: authentic task, text area and an example text panel side-by-side on desktop (stack on mobile); keep the example panel hidden until the learner submits the writing task, then reveal it; word count; no assessment-criteria table. Label every sample response, sample dialogue and writing sample as 示例 · Example, never 范文 · Model or Model answer. Keyword/length checks are not official grades.
7. **荷兰社会 · Dutch society (KNM)**: brief, non-redundant Chinese, English and Dutch explanations before scenario questions.
8. **复习 · Review**: never prefix review questions with day numbers or day labels (such as `Day 1`, `Day 001`, or `Day 1–4`); present only the question text; no introductory paragraphs before questions; cumulative earlier material; use diagnostic questions on Day 001. Review is the last learning section. After it, show previous-day navigation at bottom left, the daily course index centered, and next-day navigation at bottom right. Disable unavailable days rather than linking to missing pages; do not place a back link above the lesson.

## Bilingual explanation layout (all lessons)
- Chinese and English explanatory prose must be in **separate paragraphs** (`<p>中文解释…</p><p>English explanation…</p>`), not joined with ` · `, inline `<br>`, or language labels such as `中文：` / `English:`. Keep Chinese first, English second.
- In grammar, render **quote-style visual blocks only for Dutch examples**, never for conceptual explanations; group each Dutch example and its Chinese/English translations inside a separate `.grammar-example` block (three adjacent `<p>` elements). Keep the three lines tightly spaced (about 2px between lines) but leave a clear larger gap (about 12px) between examples. Group Chinese and English conceptual explanations in a single **plain-text, unbordered, unshaded** `.grammar-copy` with two separate `<p>` elements and similarly tight line spacing. Never nest `.grammar-example` or `.grammar-copy` inside another block. Only `.grammar-example` receives the left-border and shaded quote appearance; `.grammar-copy` is ordinary bilingual prose. Each quote block must be a **sibling** with its own closing `</div>`, containing all three language paragraphs for a Dutch example or both language paragraphs for an explanation. Do not put multiple distinct examples in one undifferentiated `.grammar-copy` block. Leave more space between different grammar points (about 20px before `.grammar-topic`) than between lines of one example. Use the shared `assets/site.css` classes instead of inline styles.
- For grammar-topic headings only, show a single CSS-generated number immediately followed on the **same row** by the concise topic name. Titles, navigation, buttons and other compact UI labels may retain bilingual ` · ` separators.
- Apply these rules to existing lessons and all future `day-NNN.html` pages. When refactoring, preserve question logic, audio, vocabulary and links; validate balanced HTML tags, no nested quote blocks, and no nested `<p>` elements; check that each `.grammar-example` has Dutch, Chinese, English together.

## Shared interaction rules
- Each grammar, listening, reading and KNM quiz must contain 2–3 questions. The cumulative review quiz must contain 5–8 questions. Apply these counts to every new lesson and to drafts before publication.
- For grammar, listening, reading, KNM and review, display one question at a time, with ← / →, numeric counter, a compact numbered question navigation bar below the question card, and `提交 · Submit`.
- Support both radio choices and fill-in questions. Preserve answers across navigation, refuse grading entirely until every question has been answered (jump to first unanswered question), accept reasonable answer variants, and reveal feedback **inside each individual question card** after submission, never as a combined answer list below the quiz. Turn each numbered navigation button light green when correct or light red when incorrect; for each incorrect answer include the correct answer and a specific bilingual explanation.
- Reuse `assets/lesson-cards.js` for question navigation and Dutch audio playback. Prefer streamed Dutch audio on mobile and desktop, falling back to an available native `nl-NL` voice. Start playback synchronously from user taps, keep audio/utterance objects alive, expose a stop function for dialogues, and disclose that online audio depends on an external provider. Do not claim offline or device-tested playback.
- Mark quiz-based sections complete only after every question in that section has been answered and submitted, regardless of whether answers are correct. Track eight sections and retain answers/drafts only during the current page session. On every fresh lesson page load or reopening, reset progress, answers, and draft to a clean 0% state; do not restore previous lesson completion from browser storage. Keep comfortable padding around the sticky progress label and bar. Maintain compatibility with `jianmu-dutch-day1` and `jianmu-dutch-day2`.
- Assign each lesson a CEFR level conservatively based on the **overall independent performance demanded** across listening, reading, speaking and writing, rather than the most advanced grammar structure or isolated vocabulary. A lesson introducing subordinate clauses or transactional vocabulary may still be A1 if its texts are short, strongly scaffolded, its answers mostly literal and its writing relies on templates. Use A2 only when multiple skills require sustained, reasonably independent routine communication, connected description, and handling more than one piece of information. Reassess borderline lessons downward and document why; CEFR labels describe task demand, not the learner's achieved proficiency. The strict holistic audit on 2026-11-18 reclassified Day 007–009 as A1. Display only standard levels A1, A2, B1 or B2, never A1+ or similar intermediate labels. Lesson title must show the correct Chinese day number and matching three-digit English day number. The short subtitle below the title should contain only the lesson topic in Chinese and English followed by its CEFR level, without KNM basics or other extra tags. Keep the Dutch index focused on lessons, without introductory goal statements or browser-storage explanations. When generating new days, ensure level-appropriate progression from A1 through A2, B1, B2; don't simply duplicate earlier content or advance the level just because the day number increased.

## Social sharing covers
- Every public page must have its own 1200 × 630 Morandi-style cover artwork in `assets/social/<page-id>.svg` and a generated PNG of the same basename. Use `home`, `language`, `dutch`, and `day-NNN` for current page IDs.
- Follow the hierarchy: world-tree branding for home; module name for Language; Dutch for the course index; and Day number, Dutch topic, Chinese topic and CEFR level for each lesson. Keep the original branchless Jianmu symbol and muted four-color palette.
- Add static, absolute-URL Open Graph tags (`og:title`, `og:description`, `og:image`, `og:url`, `og:image:width`, `og:image:height`) and `twitter:card=summary_large_image` to each page head. Set `og:image` to its actual PNG asset, never SVG; social crawlers generally do not run JavaScript.
- `.github/workflows/social-covers.yml` converts SVGs into PNGs using CairoSVG and commits them. Verify the PNG exists at its public URL after the workflow runs before claiming previews work. Social networks may cache old previews.
- For each new lesson, add its own SVG cover and OG metadata; ensure its PNG is generated and accessible.

## Workflow
1. Read the latest affected GitHub files before editing.
2. Prefer shared CSS/JS for repeated UI changes; preserve unrelated content.
3. Create `day-NNN.html`, link from Dutch index, and update adjacent lesson links.
4. Validate HTML structure and JavaScript syntax, link paths, flashcards, Quizlet export, fill-in normalization, one-at-a-time questions, answer persistence, progress, accessibility, and mobile sticky offsets.
5. Commit descriptive changes. Distinguish code checks from live browser testing; never claim an unperformed test.

Example: “Create Day 004 in Jianmu with all eight bilingual interactive sections, update the Dutch index, and preserve the shared template.”
