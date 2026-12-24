import assert from "node:assert/strict";
import { AxeBuilder } from "@axe-core/playwright";
export async function verifyEditor(page) {
  await page.locator("nav").getByText("Resume AI", { exact: true }).click();
  const demo = page.locator(".editor-demo");
  const bullet = demo.getByLabel("Achievement 1", { exact: true });
  const select = async () => {
    await page.mouse.move(5, 5);
    await bullet.focus();
    await bullet.evaluate((el) => {
      el.scrollIntoView({ block: "center" });
      el.setSelectionRange(0, 31);
      el.dispatchEvent(new MouseEvent("mouseup", { bubbles: true }));
    });
    await demo.getByText("31 characters").waitFor();
  };
  await page.setViewportSize({ width: 1280, height: 900 });
  await select();
  const bold = demo.getByRole("button", { name: "Bold", exact: true });
  await bold.click();
  assert.equal(await bold.getAttribute("aria-pressed"), "true");
  const selected = demo
    .locator(".editor-demo-paper li")
    .first()
    .locator("span[style*='font-weight: bold']");
  assert.equal(await selected.innerText(), "Built reliable payment services");
  // Pointer application keeps the selected range, and inline formatting is not block formatting.
  assert.deepEqual(
    await bullet.evaluate((el) => [el.selectionStart, el.selectionEnd]),
    [0, 31],
  );
  await demo.getByRole("button", { name: "Block style", exact: true }).click();
  let inspector = demo.locator("[data-slot=responsive-inspector]");
  await inspector.waitFor();
  await inspector.getByRole("button", { name: "Font family: Inherit" }).click();
  await inspector.getByRole("searchbox", { name: "Search fonts" }).fill("noto");
  await inspector
    .getByRole("button", { name: "Noto Sans", exact: true })
    .click();
  await inspector
    .getByRole("button", { name: "Font family: Noto Sans" })
    .waitFor();
  assert(
    await inspector
      .getByRole("button", { name: "Advanced typography" })
      .isVisible(),
  );
  assert.equal(
    await inspector.getByLabel("Line height", { exact: true }).count(),
    0,
  );
  await inspector.getByRole("button", { name: "Advanced typography" }).click();
  await inspector.getByLabel("Line height", { exact: true }).waitFor();
  await inspector.getByRole("button", { name: "Close inspector" }).click();
  await inspector.waitFor({ state: "detached" });
  const bulletId = await bullet.getAttribute("id");
  await page.waitForFunction(
    (id) => document.activeElement?.id === id,
    bulletId,
  );
  assert(await bullet.evaluate((el) => document.activeElement === el));
  for (const width of [390, 320]) {
    await page.setViewportSize({ width, height: 844 });
    await select();
    assert(await demo.evaluate((e) => e.scrollWidth <= e.clientWidth));
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    await demo.getByRole("button", { name: "More block actions" }).click();
    // Compact actions remain accessible, while selection marks stay explicit.
    const palette = page.locator("[data-slot=editor-action-palette]");
    await palette.waitFor();
    await palette
      .getByRole("button", { name: "Strikethrough", exact: true })
      .waitFor();
    const copy = palette.getByRole("button", {
      name: "Copy block ID",
      exact: true,
    });
    const bounds = await copy.boundingBox();
    assert(bounds);
    // The initial focus belongs to a different icon. Wait for the hold on copy,
    // then verify the popover remains open even after its exit-animation duration.
    await copy.dispatchEvent("pointerdown", {
      pointerType: "touch",
      clientX: bounds.x + 10,
      clientY: bounds.y + 10,
      button: 0,
      isPrimary: true,
    });
    await page.waitForTimeout(550);
    await palette
      .getByRole("status")
      .getByText("Copy block ID", { exact: true })
      .waitFor();
    await copy.dispatchEvent("pointerup", {
      pointerType: "touch",
      button: 0,
      isPrimary: true,
    });
    await copy.dispatchEvent("click", { detail: 1 });
    await page.waitForTimeout(350);
    assert(
      await palette.isVisible(),
      "Long press must never execute the action",
    );
    await copy.click();
    await demo
      .getByText("Copy block ID · gallery example", { exact: true })
      .waitFor();
    await palette.waitFor({ state: "detached" });
    await demo.getByRole("button", { name: "More block actions" }).click();
    await palette.waitFor();
    await page.keyboard.press("Escape");
    await demo.getByRole("button", { name: "Block style" }).click();
    inspector = page.locator("[data-slot=responsive-inspector-sheet]");
    await inspector.waitFor();
    assert.equal(await inspector.getAttribute("role"), "dialog");
    const result = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    assert.equal(
      result.violations.length,
      0,
      JSON.stringify(
        result.violations.map((v) => ({
          id: v.id,
          target: v.nodes[0]?.target,
        })),
      ),
    );
    await page.keyboard.press("Escape");
    await inspector.waitFor({ state: "detached" });
    await demo.getByRole("button", { name: "Block style" }).waitFor();
  }
  await demo.getByRole("button", { name: "Save", exact: true }).click();
  await demo.getByRole("button", { name: "Saved", exact: true }).waitFor();
  assert(
    await demo.getByRole("button", { name: "Saved", exact: true }).isDisabled(),
  );
  console.log(
    "Contextual editor: selection, font search, responsive inspector, keyboard and 320px checks passed",
  );
}
