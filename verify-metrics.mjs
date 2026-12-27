import assert from "node:assert/strict";

export async function verifyMetrics(browser, url) {
  const page = await browser.newPage({
    hasTouch: true,
    reducedMotion: "reduce",
  });
  try {
    await page.goto(url + "#Components");
    await page
      .getByRole("searchbox", { name: "Search components" })
      .fill("MetricReadout");
    const story = page.locator('[data-demo="MetricReadout"]');
    const quality = story.getByRole("button", {
      name: "Resume quality Breakdown",
    });
    const match = story.getByRole("button", { name: "Job match Breakdown" });
    await quality.waitFor();
    await page.evaluate(() => document.fonts.ready);
    assert.equal(await quality.getAttribute("aria-expanded"), "true");
    assert.equal(await match.getAttribute("aria-expanded"), "false");
    assert.equal(
      await match.evaluate((el) => getComputedStyle(el).letterSpacing),
      "normal",
    );
    await match.tap();
    assert.equal(await story.locator('[data-slot="badge"]').count(), 4);
    assert.equal(
      await story.locator(".destiny-metric-value .sr-only").last().innerText(),
      "0",
    );
    assert.equal(
      await story
        .locator('[aria-busy="true"]')
        .getByText("Calculating…")
        .count(),
      1,
    );
    assert.equal(await story.getByText("No data").count(), 1);
    for (const width of [1280, 320]) {
      await page.setViewportSize({ width, height: 900 });
      for (const mode of ["light", "dark"]) {
        assert(
          await story
            .locator(".destiny-metric")
            .evaluateAll(
              (cards) =>
                cards.length === 5 &&
                cards.every((card) => card.scrollWidth <= card.clientWidth),
            ),
        );
        assert((await match.boundingBox()).height >= 44);
        await story.screenshot({
          path: `/tmp/destiny-metrics-${width}-${mode}.png`,
        });
        await page.locator(".theme").click();
      }
    }
    for (const badge of await story.locator(".destiny-metric-hint").all()) {
      await badge.tap();
      const popover = page.getByRole("dialog");
      await popover.waitFor();
      assert((await popover.innerText()).length > 35);
      await page.keyboard.press("Escape");
      await popover.waitFor({ state: "hidden" });
      await page.waitForFunction(
        (el) => document.activeElement === el,
        await badge.elementHandle(),
        { timeout: 2000 },
      );
    }
    await quality.press("Space");
    assert.equal(await quality.getAttribute("aria-expanded"), "false");
    assert.equal(await match.getAttribute("aria-expanded"), "true");
    await quality.press("Enter");
    assert.equal(await quality.getAttribute("aria-expanded"), "true");
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.setViewportSize({ width: 1280, height: 900 });
    const card = story.getByRole("group", { name: "Resume quality" });
    await story.getByRole("button", { name: "Replay calculation" }).click();
    await card.locator(".destiny-metric-loading").waitFor();
    assert.doesNotMatch(await card.innerText(), /[0-9]/);
    const frames = await card.evaluate(
      (el) =>
        new Promise((resolve) => {
          const values = [];
          const observer = new MutationObserver(() => {
            const counter = el.querySelector('[data-slot="animated-counter"]');
            if (!counter) return;
            values.push(Number(counter.textContent));
            if (values.at(-1) === 82) finish();
          });
          const timeout = setTimeout(finish, 6000);
          function finish() {
            clearTimeout(timeout);
            observer.disconnect();
            resolve(values);
          }
          observer.observe(el, {
            childList: true,
            subtree: true,
            characterData: true,
          });
        }),
    );
    assert.equal(frames[0], 0);
    assert(frames.some((n) => n > 0 && n < 82));
    assert.equal(frames.at(-1), 82);
    await page.getByRole("searchbox").fill("UsageDial");
    const meters = page.getByRole("meter");
    await meters.first().waitFor();
    assert.deepEqual(
      await meters.evaluateAll((nodes) =>
        nodes.map((el) => el.getAttribute("aria-valuenow")),
      ),
      ["4", "0", "5"],
    );
    await page.getByRole("button", { name: /Profile/ }).click();
    const dialog = page.getByRole("dialog");
    await dialog.getByText("4/5 credits left").waitFor();
    assert.match(await dialog.getByRole("timer").innerText(), /Refreshes in/);
    await page.keyboard.press("Escape");
    await dialog.waitFor({ state: "hidden" });
    const example = page.getByLabel("Allowance example");
    await example.selectOption("guest");
    await page.getByRole("button", { name: "Review allowance" }).click();
    assert.equal(await dialog.getByRole("timer").count(), 0);
    await dialog.getByRole("button", { name: "Sign in and keep draft" }).click();
    await dialog.getByText("5/5 credits left").waitFor();
    await page.keyboard.press("Escape");
    await dialog.waitFor({ state: "hidden" });
    await example.selectOption("empty");
    await page.getByRole("button", { name: /Profile/ }).click();
    await dialog.getByText(/Wait until the next refresh/).waitFor();
    await dialog.getByRole("timer").waitFor();
    assert.equal(await dialog.getByText(/Sign in/).count(), 0);
  } finally {
    await page.close();
  }
}
