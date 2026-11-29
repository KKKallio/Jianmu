const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const { chromium } = require('playwright');

async function test(day) {
  const site = 'http://127.0.0.1:8031';
  const course = site + '/modules/language/dutch/';
  const server = spawn('python3', ['-m', 'http.server', '8031', '--bind', '127.0.0.1'], { stdio: 'ignore' });
  let browser;
  try {
    for (let attempt = 0; ; attempt++) {
      try {
        if ((await fetch(course)).ok) break;
      } catch (error) {
        if (attempt >= 19) throw error;
      }
      assert(attempt < 19, 'Local server did not respond');
      await new Promise(resolve => setTimeout(resolve, 250));
    }
    browser = await chromium.launch(process.env.JIANMU_CHROMIUM ? {
      executablePath: process.env.JIANMU_CHROMIUM,
    } : {});
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 }, permissions: ['clipboard-read', 'clipboard-write'],
    });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(course);
    await page.locator(`a[href="lessons/day-${day}.html"]`).click();
    assert(page.url().endsWith(`/day-${day}.html`));
    assert.match(await page.locator('#pct').innerText(), /0%/);
    assert(await page.locator('.pronounce-card').isVisible());
    await page.getByRole('button', { name: /Flip card/ }).click();
    assert(await page.locator('.pronounce-card').isHidden());
    assert.equal(await page.locator('#term').getAttribute('lang'), 'en');
    for (let i = 1; i < 20; i++) {
      await page.getByRole('button', { name: /Next card/ }).click();
    }
    assert.equal(await page.locator('#cardCount').innerText(), '20/20');
    await page.getByRole('button', { name: /Copy to Quizlet/ }).click();
    assert.equal(await page.evaluate(() => navigator.clipboard.readText()),
      await page.evaluate(() => words.map(pair => pair.join('\t')).join('\n')));

    await page.getByText('文字稿 · Transcript').click();
    assert((await page.locator('details[open] [lang=nl] p').count()) >= 8);
    const all = await page.evaluate(() => quizzes);
    let exercisedWrong = false;
    for (const [section, questions] of Object.entries(all)) {
      const quiz = page.locator('#' + section);
      const panel = page.locator('section').filter({ has: quiz });
      const submit = panel.getByRole('button', { name: '提交 · Submit' });
      await submit.click();
      assert(await panel.locator('.quiz-incomplete').isVisible());
      assert.equal(await page.evaluate(key => !!state.done[key], section), false);
      let wrongIndex;
      for (const [i, [, options, solution]] of questions.entries()) {
        await panel.getByRole('button', { name: `第 ${i + 1} 题 · Question ${i + 1}`, exact: true }).click();
        const active = quiz.locator('.q:visible');
        assert.equal(await active.count(), 1);
        if (options.length) {
          const index = exercisedWrong ? solution : (solution + 1) % options.length;
          if (!exercisedWrong) {
            wrongIndex = i;
            exercisedWrong = true;
          }
          await active.locator('input[type=radio]').nth(index).check();
        } else {
          await active.locator('input').fill(`  ${solution[0].toLocaleUpperCase('nl-NL')}!  `);
        }
      }
      assert.equal(await page.evaluate(key => !!state.done[key], section), false);
      await submit.click();
      assert.equal(await page.evaluate(key => !!state.done[key], section), true);
      assert.equal(await panel.locator('.quiz-number-correct').count(),
        questions.length - Number(wrongIndex !== undefined));
      if (wrongIndex !== undefined) {
        await panel.getByRole('button', { name: `第 ${wrongIndex + 1} 题 · Question ${wrongIndex + 1}`, exact: true }).click();
        const feedback = await quiz.locator('.answer-feedback.incorrect:visible').innerText();
        const explanations = await page.evaluate(({ section, wrongIndex }) =>
          lessonFeedback[section][wrongIndex].split(' · '), { section, wrongIndex });
        for (const line of explanations) assert(feedback.includes(line));
      }
    }
    await page.locator('[aria-controls="speaking-task-2"]').click();
    assert(await page.locator('#speaking-task-2').isVisible());
    const example = page.locator('#writingExample');
    const draft = page.locator('#draft');
    const submit = page.locator('section').filter({ has: draft }).getByRole('button', { name: '提交 · Submit' });
    assert(await example.isHidden());
    await submit.click();
    assert(await example.isHidden());
    await draft.fill(await example.locator('p').allTextContents().then(lines => lines.join(' ')));
    assert(await example.isHidden());
    await submit.click();
    assert(await example.isVisible());
    assert.match(await page.locator('#pct').innerText(), /100%/);
    await page.evaluate(() => window.scrollTo(0, 700));
    assert(await page.evaluate(() => {
      const rect = selector => document.querySelector(selector).getBoundingClientRect();
      return Math.abs(rect('.site-header').bottom - rect('.sub-nav').top) < 2
        && Math.abs(rect('.sub-nav').bottom - rect('.lesson-sticky').top) < 2
        && document.documentElement.scrollWidth === innerWidth;
    }));
    await page.getByRole('button', { name: /Toggle theme/ }).click();
    assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark');
    await page.reload();
    assert(await example.isHidden());
    assert.equal(await draft.inputValue(), '');
    assert.match(await page.locator('#pct').innerText(), /0%/);
    const previous = String(Number(day) - 1).padStart(3, '0');
    await page.locator(`.lesson-bottom-nav a[href="day-${previous}.html"]`).click();
    await page.locator(`.lesson-bottom-nav a[href="day-${day}.html"]`).click();
    const image = await context.request.get(site + `/assets/social/day-${day}.png`);
    assert.equal(image.status(), 200);
    const png = await image.body();
    assert.equal(png.readUInt32BE(16), 1200);
    assert.equal(png.readUInt32BE(20), 630);
    assert.deepEqual(errors, []);
    console.log('Passed Chromium checks for navigation, flashcards, clipboard, quizzes, progress, writing, mobile layout, dark mode and cover.');
  } finally {
    if (browser) await browser.close();
    server.kill();
  }
}

test(process.argv[2]).catch(error => {
  console.error(error);
  process.exitCode = 1;
});
