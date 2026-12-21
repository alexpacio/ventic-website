import { expect, test } from "@playwright/test";

const offer = "https://licman-saas.netter.io/showcase?product=venticode";
for (const lang of ["it", "en"]) {
  const base = lang === "it" ? "" : "/en";
  test(`Venticode pricing, features and checkout in ${lang}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    for (const slug of ["", "platform/", "install-venticode/", "pricing/", "venticode/"]) {
      await page.goto(`${base}/${slug}?nolocale=1`);
      const main = page.locator("main");
      await expect(main.locator("h1")).toHaveCount(1);
      await expect(main.locator(`a[href="${offer}"]`).first()).toContainText(lang === "it" ? "9,90" : "9.90");
      await expect(main).not.toContainText(/source-available/i);
      await expect(main.locator('a[href*="github.com/alexpacio/venticode"]')).toHaveCount(0);
      for (const width of [360, 1440]) {
        await page.setViewportSize({ width, height: 900 });
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), slug).toBe(true);
      }
      if (slug === "venticode/" || slug === "pricing/") {
        await main.locator("#vc-count").fill("3");
        await expect(main.locator("output").first()).toContainText(lang === "it" ? "29,70" : "29.70");
        await main.locator("#vc-count").fill("0");
        await expect(main.locator("output").first()).toHaveText("—");
        await expect(main.locator('a[href*="/commercial/brochures/"]').first()).toHaveAttribute("href", new RegExp(`language=${lang}&format=pdf`));
      }
    }
    await expect(page.locator("details[name=vc-tour]")).toHaveCount(6);
    await page.locator("details[name=vc-tour] summary").last().click();
    await expect(page.locator("details[open]")).toContainText(/PII masking/i);
  });
}
