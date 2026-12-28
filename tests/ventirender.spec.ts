import { expect, test } from "@playwright/test";

for (const lang of ["it", "en"]) {
  const base = lang === "it" ? "" : "/en";
  const path = `${base}/ventirender/`;

  test(`Ventirender examples, tour and video (${lang})`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(`${path}?nolocale=1`);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("#ai")).toContainText("OpenRouter");
    await expect(page.locator("#ai small")).toHaveText(lang === "it" ? "In programma" : "Planned");
    await expect(page.locator(".feature")).toHaveCount(8);
    await expect(page.locator("#requisiti")).toContainText("Windows 11 24H2");
    await expect(page.locator("#requisiti")).toContainText("macOS 26");
    await expect(page.locator("#prezzi")).toContainText(lang === "it" ? "4,95 €" : "€4.95");
    await expect(page.locator("#prezzi s")).toHaveText(lang === "it" ? "9,95 €" : "€9.95");
    await expect(page.locator("#prezzi")).toContainText(lang === "it" ? "Fino al 1° maggio 2027" : "Until 1 May 2027");
    await expect(page.locator(".deal a")).toHaveAttribute("href", "#prezzi");
    const licman = "https://licman-saas.netter.io/";
    await expect(page.locator("#prezzi a").first()).toHaveAttribute("href", licman + "showcase?product=ventirender");
    await expect(page.locator("#prezzi a").last()).toHaveAttribute("href", "#download");
    await expect(page.locator("#download ol")).toContainText(lang === "it" ? "Avvia demo gratuita" : "Start free demo");
    await expect(page.locator("#download ol")).toContainText(lang === "it" ? "automaticamente" : "automatically");
    const packages = page.locator("#download article a");
    await expect(packages).toHaveCount(3);
    for (const [index, end] of [".dmg", "-x64-setup.exe", "-arm64-setup.exe"].entries()) {
      await expect(packages.nth(index)).toHaveAttribute("href", new RegExp(`/ventic-public-release-artifacts\\.s3\\.fra\\.databucket\\.eu/ventirender/(\\d+\\.\\d+\\.\\d+)/Ventirender-\\1${end}$`));
    }
    for (const width of [320, 390, 820, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.evaluate(() => document.fonts.ready);
      expect(await page.evaluate(() => document.documentElement.scrollWidth), String(width)).toBeLessThanOrEqual(width);
    }

    const slider = page.getByRole("slider");
    await slider.press("End");
    await expect(slider).toHaveValue("100");
    await expect(page.locator(".frame")).toHaveCSS("--split", "100%");
    await page.locator(".expand").click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.locator(".options button").nth(1).click();
    await expect(page.locator(".scene img:visible").first()).toHaveAttribute("src", /cucina.webp$/);
    await page.keyboard.press("Escape");
    await page.locator(".options button").last().click();
    await expect(page.locator(".scene img:visible").first()).toHaveAttribute("src", /poltrona-verde.webp$/);

    const player = page.locator("video");
    await expect(player).toHaveAttribute("src", `/video/ventirender-promo-${lang}.mp4`);
    await expect(player).toHaveAttribute("preload", "none");
    await page.locator(".play").click();
    await expect(player).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(player).toHaveJSProperty("paused", true);

    await page.setViewportSize({ width: 390, height: 844 });
    await page.locator("header.bar .menu > summary").click();
    await expect(page.locator(`.drawer [href="${path}"]`)).toHaveAttribute("aria-current", "page");
    await page.keyboard.press("Escape");
    await expect(page.locator(".drawer")).toBeHidden();
    const steps = page.locator(".steps button");
    await expect(steps).toHaveCount(9);
    for (const [index, button] of (await steps.all()).entries()) {
      await button.click();
      const shot = page.locator(".tour figure:visible img");
      await expect(shot).toHaveAttribute("src", new RegExp(`/ventirender/${index + 1}-`));
      await expect.poll(() => shot.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
    }
    await page.locator(".tour figure:visible a").click();
    await expect(page.getByRole("dialog").locator("img")).toHaveAttribute("src", /9-costi.webp$/);
    await page.getByRole("button", { name: "Zoom" }).click();
    await expect(page.getByRole("button", { name: "Zoom" })).toHaveAttribute("aria-pressed", "true");
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveCount(0);
  });
}
