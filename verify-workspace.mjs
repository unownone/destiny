import assert from "node:assert/strict";
import { AxeBuilder } from "@axe-core/playwright";

export async function verifyWorkspace(page) {
  await page.locator("nav").getByText("Resume AI", { exact: true }).click();
  const demo = page.locator("[data-slot=workspace-demo]");
  await demo.waitFor();
  for (const width of [1280, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    const section = demo.getByRole("button", { name: /Typography/ });
    await section.scrollIntoViewIfNeeded();
    const bounds = () =>
      section.evaluate((el) => ({
        header: el.getBoundingClientRect().height,
        card: el.closest("[data-slot=accordion-item]").getBoundingClientRect()
          .height,
      }));
    await section.click();
    await page.waitForTimeout(250);
    assert.equal(await section.getAttribute("aria-expanded"), "false");
    const folded = await bounds();
    assert(
      folded.card <= folded.header + 2.1,
      "collapsed section retains space",
    );
    await section.click();
    await page.waitForTimeout(250);
    assert.equal(await section.getAttribute("aria-expanded"), "true");
    assert((await bounds()).card > folded.card + 50);
    const styles = demo.getByRole("button", { name: "Text styles" });
    await styles.click();
    await page.waitForTimeout(250);
    assert.equal(await styles.getAttribute("aria-expanded"), "true");
    await styles.click();
    await page.waitForTimeout(250);
    assert.equal(await styles.getAttribute("aria-expanded"), "false");
    assert.equal(await demo.getByText("Heading weight").count(), 0);
    const add = demo.getByRole("button", { name: "Increase Body size" });
    await add.click();
    assert.match(await section.innerText(), /10.5 pt/);
    await demo.getByRole("button", { name: "Decrease Body size" }).click();
    const font = demo.getByRole("button", { name: "Document font: Inter" });
    await font.click();
    assert.equal(
      await demo.getByRole("button", { name: "Inherit", exact: true }).count(),
      0,
    );
    await demo.getByRole("searchbox", { name: "Search fonts" }).fill("noto");
    await demo.getByRole("button", { name: "Noto Sans", exact: true }).click();
    assert.match(await section.innerText(), /Noto Sans/);
    await demo
      .getByRole("button", { name: "Document font: Noto Sans" })
      .click();
    await demo.getByRole("button", { name: "Inter", exact: true }).click();
    await demo.getByRole("button", { name: "Save", exact: true }).click();
    const before = await demo.boundingBox();
    await demo.getByRole("button", { name: "Peek folders" }).click();
    await page.locator(".destiny-sidebar-peek").waitFor();
    await page.waitForTimeout(300);
    const after = await demo.boundingBox();
    assert.equal(before.x, after.x);
    assert.equal(before.width, after.width);
    await page.keyboard.press("Escape");
    await page.locator(".destiny-sidebar-peek").waitFor({ state: "detached" });
    assert(
      await demo
        .getByRole("button", { name: "Peek folders" })
        .evaluate((el) => document.activeElement === el),
    );
    await demo.getByRole("button", { name: "Export", exact: true }).click();
    const dialog = page.locator("[data-slot=responsive-action-dialog]");
    await dialog.waitFor();
    await page.waitForTimeout(260);
    const box = await dialog.boundingBox();
    assert(box.x >= -1 && box.x + box.width <= width + 1);
    if (width < 768)
      assert(
        Math.abs(box.y + box.height - 900) <= 2,
        "mobile sheet is not bottom aligned",
      );
    await dialog.getByRole("radio", { name: "PDF" }).focus();
    await page.keyboard.press("ArrowRight");
    assert(await dialog.getByRole("radio", { name: "Word" }).isChecked());
    await dialog.getByText("LaTeX", { exact: true }).click();
    assert(await dialog.getByRole("radio", { name: "LaTeX" }).isChecked());
    await dialog
      .getByRole("textbox", { name: "Export filename" })
      .fill("example");
    await page.setViewportSize({
      width: width === 1280 ? 390 : 1280,
      height: 900,
    });
    assert.equal(
      await dialog
        .getByRole("textbox", { name: "Export filename" })
        .inputValue(),
      "example",
    );
    await page.setViewportSize({ width, height: 900 });
    // A breakpoint change must not restart the entrance animation or change opacity.
    await dialog.evaluate(
      (el) =>
        new Promise((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(resolve)),
        ),
    );
    assert.equal(
      await dialog.evaluate((el) => getComputedStyle(el).opacity),
      "1",
    );
    assert.equal(
      await dialog.evaluate((el) =>
        el.getAnimations().some((a) => a.playState === "running"),
      ),
      false,
    );
    const result = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    assert.deepEqual(
      result.violations.map((v) => ({
        id: v.id,
        nodes: v.nodes.map((n) => n.target),
      })),
      [],
    );
    await dialog.getByRole("radio", { name: "PDF" }).focus();
    await page.keyboard.press("Space");
    await dialog.getByRole("button", { name: "Close", exact: true }).click();
    await dialog.waitFor({ state: "detached" });
    await demo.locator("[data-slot=revision-select]").nth(1).click();
    assert.equal(
      await demo
        .locator("[data-slot=revision-select]")
        .nth(1)
        .getAttribute("aria-current"),
      "true",
    );
    await demo.getByRole("button", { name: "Download revision 14" }).click();
    assert.match(
      await demo.locator("[role=status]").last().innerText(),
      /Download v14/,
    );
    await demo.locator("input[type=file]").setInputFiles({
      name: "example.pdf",
      mimeType: "application/pdf",
      buffer: Buffer.from("fixture"),
    });
    assert.equal(
      await demo.getByText("example.pdf · Ready for review").count(),
      1,
    );
    const drop = demo.locator("[data-slot=file-drop-region]");
    await drop.evaluate((el) => {
      const dt = new DataTransfer();
      dt.items.add(new File(["fixture"], "drop.docx"));
      el.dispatchEvent(
        new DragEvent("dragenter", {
          bubbles: true,
          cancelable: true,
          dataTransfer: dt,
        }),
      );
      el.dispatchEvent(
        new DragEvent("drop", {
          bubbles: true,
          cancelable: true,
          dataTransfer: dt,
        }),
      );
    });
    assert.equal(
      await demo.getByText("drop.docx · Ready for review").count(),
      1,
    );
    await drop.evaluate((el) => {
      const dt = new DataTransfer();
      dt.items.add(new File(["a"], "a.pdf"));
      dt.items.add(new File(["b"], "b.pdf"));
      el.dispatchEvent(
        new DragEvent("drop", {
          bubbles: true,
          cancelable: true,
          dataTransfer: dt,
        }),
      );
    });
    assert.equal(
      await demo.getByRole("alert").innerText(),
      "Choose one file at a time.",
    );
    assert.equal(
      await demo.getByText("drop.docx · Ready for review").count(),
      1,
    );
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    console.log("workspace controls passed", width);
  }
  await page.emulateMedia({ reducedMotion: "reduce" });
  await demo.getByRole("button", { name: "Export", exact: true }).click();
  assert.equal(
    await page
      .locator("[data-slot=responsive-action-dialog]")
      .evaluate((el) => getComputedStyle(el).animationName),
    "none",
  );
  await page.keyboard.press("Escape");
  await page
    .locator("[data-slot=responsive-action-dialog]")
    .waitFor({ state: "detached" });
  await page.emulateMedia({ reducedMotion: "no-preference" });
}
