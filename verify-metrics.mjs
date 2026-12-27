import assert from "node:assert/strict";

export async function verifyMetrics(browser, url) {
  const page = await browser.newPage({ hasTouch: true, reducedMotion: "reduce" });
  try {
    await page.goto(url + "#Components");
    await page.getByRole("searchbox", { name: "Search components" }).fill("MetricReadout");
    const story = page.locator('[data-demo="MetricReadout"]');
    const quality = story.getByRole("button", { name: "Resume quality Breakdown" });
    const match = story.getByRole("button", { name: "Job match Breakdown" });
    await quality.waitFor();
    await page.evaluate(() => document.fonts.ready);
    assert.equal(await quality.getAttribute("aria-expanded"), "true");
    assert.equal(await match.getAttribute("aria-expanded"), "false");
    assert.equal(await match.evaluate(el => getComputedStyle(el).letterSpacing), "normal");
    await match.tap();
    assert.equal(await story.locator('[data-slot="badge"]').count(), 4);
    assert.equal(await story.getByText("0", { exact: true }).count(), 1);
    assert.equal(await story.locator('[aria-busy="true"]').getByText("Calculating…").count(), 1);
    assert.equal(await story.getByText("No data").count(), 1);
    for (const width of [1280, 320]) {
      await page.setViewportSize({ width, height: 900 });
      for (const mode of ["light", "dark"]) {
        assert(await story.locator(".destiny-metric").evaluateAll(cards =>
          cards.length === 5 && cards.every(card => card.scrollWidth <= card.clientWidth)
        ));
        assert((await match.boundingBox()).height >= 44);
        await story.screenshot({ path: `/tmp/destiny-metrics-${width}-${mode}.png` });
        await page.locator(".theme").click();
      }
    }
    await quality.press("Space");
    assert.equal(await quality.getAttribute("aria-expanded"), "false");
    assert.equal(await match.getAttribute("aria-expanded"), "true");
    await quality.press("Enter");
    assert.equal(await quality.getAttribute("aria-expanded"), "true");
  } finally {
    await page.close();
  }
}
