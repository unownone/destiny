import assert from "node:assert/strict";
import {createElement as h} from "react";
import {renderToString} from "react-dom/server";
import {chromium} from "playwright";
import {preview} from "vite";
import {DocumentScene, BranchScene} from "./dist/index.js";
const rendered = renderToString(h(DocumentScene, {label:"Story", steps:[{id:"draft",label:"Draft",description:"Initial description",scene:"Initial content"},{id:"next",label:"Next",description:"Next description",scene:"Next content"}]}));
assert(rendered.includes("Initial content") && rendered.includes("Next"));
assert.equal(renderToString(h(DocumentScene,{label:"Empty",steps:[]})), "");
assert(renderToString(h(BranchScene,{label:"Variations",source:{id:"a",label:"Original"},branches:[{id:"b",label:"Copy"}]})).includes("Copy"));
const server = await preview({build:{outDir:"site"},preview:{host:"127.0.0.1",port:4178}});
const browser = await chromium.launch({executablePath:process.env.CHROMIUM || "/usr/bin/chromium",args:["--no-sandbox"]});
try {
  for (const width of [360,390,1280]) for (const colorScheme of ["light","dark"]) {
    const page = await browser.newPage({viewport:{width,height:900},colorScheme,reducedMotion:"reduce"});
    const errors=[]; page.on("pageerror", error=>errors.push(error.message));
    await page.goto(server.resolvedUrls.local[0]);
    await page.locator("nav").getByText("Components",{exact:true}).click();
    await page.getByRole("searchbox",{name:"Search components"}).fill("DocumentScene");
    const scene=page.locator('[data-slot="document-scene"]');
    await scene.getByRole("button",{name:/Tailor/}).focus();
    await page.keyboard.press("Enter");
    assert(await scene.getByText("A variation highlights relevant work.").isVisible());
    assert.equal(await scene.getByRole("button",{name:/Tailor/}).getAttribute("aria-current"),"step");
    assert(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth));
    assert.deepEqual(errors,[]);
    await page.getByRole("searchbox",{name:"Search components"}).fill("BranchScene");
    assert(await page.locator('[data-slot="branch-scene"]').getByText("Original document").isVisible());
    assert(await page.locator('[data-slot="branch-scene"]').getByText("Product role").isVisible());
    assert(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth));
    await page.close();
  }
  console.log("Document story SSR, keyboard, responsive and theme checks passed");
} finally {await browser.close(); await server.close();}
