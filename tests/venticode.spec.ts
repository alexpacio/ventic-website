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

test("Both download catalogues link to the same signed 1.0.0 release", async ({ page }) => {
  const root = "https://ventic-public-release-artifacts.s3.fra.databucket.eu/venticode/commercial/1.0.0/";
  const names = ["android-arm64.apk", "web.tar.gz", "chrome.zip", "vscode.vsix", "design-vscode.vsix", "design-web.tar.gz"];
  for (const role of ["standalone", "client", "gui", "tui", "cli", "harness", "server", "desktop"]) {
    names.push(role + "-windows-x64.zip", role + "-linux-x64." + (role === "desktop" ? "zip" : "tar.gz"));
  }
  const expected = [...names.map(n => "Venticode-1.0.0-" + n), "SHA256SUMS", "SHA256SUMS.minisig", "minisign.pub"];
  for (const base of ["", "/en"]) {
    await page.goto(base + "/venticode/?nolocale=1#download");
    const section = page.locator("#download");
    await expect(section.locator(`a[href="${offer}"]`)).toHaveCount(1);
    const links = await section.locator(`a[href^="${root}"]`).evaluateAll(anchors => anchors.map(a => a.getAttribute("href")));
    expect(links.sort()).toEqual(expected.map(n => root + n).sort());
    await page.setViewportSize({ width: 360, height: 800 });
    for (const summary of await section.locator("summary").all()) await summary.click();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
});
