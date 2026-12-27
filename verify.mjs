import { verifyMetrics } from "./verify-metrics.mjs";
import { verifyWorkspace } from "./verify-workspace.mjs";
import { verifyEditor } from "./verify-editor.mjs";
import { verifyControls } from "./verify-controls.mjs";
import { chromium } from "playwright";
import { AxeBuilder } from "@axe-core/playwright";
import assert from "node:assert/strict";
import { preview } from "vite";
const server = await preview({
  build: { outDir: "site" },
  preview: { host: "127.0.0.1" },
});
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
try {
  const page = await (await browser.newContext({permissions:["clipboard-read","clipboard-write"]})).newPage();
  page.setDefaultTimeout(3500);
  page.on("pageerror", (e) => {
    console.error(e);
    process.exitCode = 1;
  });
  await page.goto(server.resolvedUrls.local[0]);
  await page.evaluate(() => document.fonts.ready);
  assert(await page.evaluate(() => Array.from(document.fonts).some(font => font.family.includes("Space Grotesk") && font.status === "loaded")));
  const click = (text) => page.getByText(text, { exact: true }).first().click();
  const key = (k) => page.keyboard.press(k);
  for (const width of [1280, 360]) {
    await page.setViewportSize({ width, height: 900 });
    for (const mode of ["light", "dark"]) {
      for (const name of ["Foundations", "Components", "Icons", "Resume AI", "JobOS", "Portfolio"]) {
        await page.locator("nav").getByText(name).click();
        await page.locator("h1", { hasText: name }).waitFor();
        assert(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
          name,
        );
        if (name === "Resume AI") {
          for (const name of ["Full name", "Summary"]) {
            const field = page.getByRole("textbox", { name, exact: true });
            await field.focus();
            await page.waitForTimeout(250);
            const [outline, shadow, border] = await field.evaluate((el) => {
              const style = getComputedStyle(el);
              return [style.outlineStyle, style.boxShadow, style.borderWidth];
            });
            assert.equal(outline, "none");
            assert.match(shadow, /inset/);
            assert.equal(border, "1px");
          }
        }
        if (name === "Foundations") {
          await page.screenshot({
            path: "/tmp/destiny-" + width + mode + ".png",
          });
          assert.match(
            await page.locator("code").first().innerText(),
            mode === "light" ? /FAF8F1/ : /15171C/,
          );
        }
        const result = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
          .analyze();
        console.log(
          width,
          mode,
          name,
          result.violations.length,
          "axe violations",
        );
        for (const v of result.violations) {
          console.error(
            name,
            mode,
            width,
            v.id,
            v.nodes[0].target,
            v.nodes[0].failureSummary,
          );
          process.exitCode = 1;
        }
      }
      await page.locator(".theme").click();
    }
  }
  await verifyMetrics(browser, server.resolvedUrls.local[0]);
  await click("Components");
  const filter = page.getByRole("searchbox", { name: "Search components" });
  await filter.waitFor();
  assert.equal(await page.locator("[data-demo]").count(), 88);
  await filter.fill("CodeBlock");
  await page.getByRole("button", {name:"Copy code"}).click();
  assert.equal(await page.evaluate(() => navigator.clipboard.readText()), "npx skills@latest add unownone/skills");
  await page.getByRole("status").filter({hasText:"Copied to clipboard."}).waitFor();
  await filter.fill("Button");
  const buttonLink = page.getByRole("link", { name: "Button link" });
  await buttonLink.scrollIntoViewIfNeeded();
  await buttonLink.hover();
  await page.mouse.down();
  await page.waitForTimeout(200);
  assert.notEqual(await buttonLink.evaluate(el => getComputedStyle(el).transform), "none");
  await page.mouse.up();
  await filter.fill("multi select");
  await page.locator("[data-demo=Button]").waitFor({ state: "detached" });
  assert.equal(await page.locator("[data-demo]").count(), 1);
  await page.getByRole("button", { name: "Locations (1)" }).click();
  await page.getByRole("checkbox", { name: "London" }).click();
  await key("Escape");
  await page.getByText("Berlin, London").waitFor();
  await filter.fill("combobox");
  await page.locator("input[role=combobox]").fill("tok");
  await page.getByRole("option", { name: "Tokyo" }).click();
  assert.equal(await page.locator("input[role=combobox]").inputValue(), "Tokyo");
  await filter.fill("data table");
  await click("Roles");
  assert.equal(
    await page
      .locator("[data-demo=DataTable] tbody tr")
      .first()
      .locator("td")
      .first()
      .innerText(),
    "Research",
  );
  await filter.fill("");
  const trigger = page.getByText("View details");
  await trigger.focus();
  await key("Enter");
  await page.getByRole("dialog").waitFor();
  await key("Tab");
  assert(
    await page.evaluate(
      () => !!document.activeElement.closest("[role=dialog]"),
    ),
  );
  await key("Escape");
  await page.getByRole("dialog").waitFor({ state: "detached" });
  assert(await trigger.evaluate((e) => document.activeElement === e));
  await click("Summary");
  await key("ArrowRight");
  await page.getByText("Version 1 saved").waitFor();
  await click("Icons");
  await page.getByLabel("Search icons").fill("cursor");
  await page.getByRole("button", { name: /Copy <CursorIcon/ }).waitFor();
  await page.getByRole("button", { name: "32px" }).click();
  await page.getByRole("button", { name: "Copy <CursorIcon size={32} />" }).click();
  await page.getByText("Copied <CursorIcon size={32} />").waitFor();
  assert.equal(await page.evaluate(()=>navigator.clipboard.readText()), "<CursorIcon size={32} />");
  await click("Resume AI");
  await page.getByLabel("Full name").fill("Sam Green");
  await page.getByText("Sam Green").waitFor();
  await page.getByRole("button", { name: "Save draft", exact: true }).click();
  await page.getByText("Draft saved for this session").waitFor();
  await page.reload();
  await page.getByText("Sam Green").waitFor();
  await click("JobOS");
  await page.getByRole("button", { name: /Figma/ }).click();
  await page.locator("article h3", { hasText: "Figma" }).waitFor();
  await click("Mark followed up");
  await click("Undo follow-up");
  await page.getByLabel("Search applications").fill("xyz");
  await page.getByText(/No matches/).waitFor();
  await verifyControls(page);
  await verifyEditor(page);
  await verifyWorkspace(page);
  console.log("Flows complete");
} finally {
  await browser.close();
  await server.close();
}
