import assert from "node:assert/strict";

export async function verifyControls(page) {
  const scheme = page.getByRole("combobox", { name: "Color scheme" });
  const escape = () => page.keyboard.press("Escape");
  const inside = async (locator) => {
    await locator.waitFor();
    await page.waitForTimeout(180);
    assert(
      await locator.evaluate((el) => {
        const r = el.getBoundingClientRect();
        return (
          r.left >= 0 &&
          r.right <= innerWidth &&
          r.top >= 0 &&
          r.bottom <= innerHeight &&
          el.scrollWidth <= el.clientWidth + 1
        );
      }),
      "Popup should fit inside the viewport",
    );
  };
  for (const width of [320, 360, 1280]) {
    await page.setViewportSize({ width, height: 600 });
    await page.locator("nav").getByText("Components").click();
    await page.getByLabel("Search components").waitFor();
    for (const palette of ["Orchid", "Grove", "Paper"]) {
      await scheme.click();
      await inside(page.getByRole("listbox"));
      await page.getByRole("option", { name: palette, exact: true }).click();
      assert.equal(await scheme.textContent(), palette);
      assert(await scheme.evaluate((el) => el.scrollWidth <= el.clientWidth));
    }
    await page.getByLabel("Preferred city").click();
    await inside(page.getByRole("listbox"));
    await escape();
    await page.locator('[data-demo="DropdownMenu"] button').click();
    await inside(page.getByRole("menu"));
    await escape();
    await page.locator("nav").getByText("Resume AI").click();
    const area = page.getByRole("textbox", { name: "Summary" });
    await area.waitFor();
    assert(
      await area.evaluate(
        (el) =>
          el.clientHeight >=
          el.rows * parseFloat(getComputedStyle(el).lineHeight),
      ),
    );
    await area.evaluate((el) => el.setAttribute("aria-invalid", "true"));
    await area.focus();
    await page.waitForTimeout(250);
    assert(
      await area.evaluate((el) => {
        const s = getComputedStyle(el);
        const marker = document.createElement("span");
        el.after(marker);
        marker.style.color = "var(--destructive)";
        const color = getComputedStyle(marker).color;
        marker.remove();
        return (
          s.borderTopColor === color &&
          s.boxShadow.includes(color) &&
          s.boxShadow.includes("inset")
        );
      }),
      "Invalid focus should use a single destructive stroke",
    );
    await area.evaluate((el) => el.removeAttribute("aria-invalid"));
    await page.locator(".theme").click();
  }
  await page.locator(".theme").click();
}
