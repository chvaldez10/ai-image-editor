import { expect, test } from "./fixtures";

const homeLinks = [
  ["Features", "#features"],
  ["Pricing", "#pricing"],
  ["Contact", "#contact"],
] as const;
const headerWidths = [320, 375, 430, 640, 767, 768, 1024, 1440];
const desktopBreakpoint = 768;

test("homepage keeps its palette, typography, and responsive navigation", async ({
  page,
}, testInfo) => {
  const response = await page.goto("/", { waitUntil: "domcontentloaded" });
  if (!response) throw new Error("The homepage returned no document response.");
  expect(
    response.ok(),
    `Expected the local homepage to load, but received HTTP ${response.status()}`,
  ).toBe(true);

  const main = page.getByRole("main");
  const banner = page.getByRole("banner");
  const brand = banner.getByRole("link", { name: "AI Image Generator" });
  const navigation = banner.getByRole("navigation", { name: "Main" });
  const menuButton = banner.getByRole("button", { name: "Main navigation" });

  await test.step("defaults to dark with the original slate background", async () => {
    await expect(page.locator("html")).toHaveClass(/(?:^|\s)dark(?:\s|$)/);
    await expect(main).toHaveCSS("color", "rgb(255, 255, 255)");

    const colors = await main.evaluate((element) => {
      const canvas = document.createElement("canvas");
      canvas.width = 2;
      canvas.height = 1;
      const context = canvas.getContext("2d");
      if (!context) throw new Error("Could not compare homepage colors.");

      context.fillStyle = getComputedStyle(element).backgroundColor;
      context.fillRect(0, 0, 1, 1);
      context.fillStyle = "oklch(20.8% 0.042 265.755)";
      context.fillRect(1, 0, 1, 1);
      const pixels = context.getImageData(0, 0, 2, 1).data;
      return {
        actual: Array.from(pixels.slice(0, 4)),
        slate: Array.from(pixels.slice(4)),
      };
    });
    expect(colors.actual, "The main background should stay slate-900").toEqual(
      colors.slate,
    );
  });

  await test.step("uses Inter and loads the font face", async () => {
    const interFamily = /^["']?Inter["']?(?:,|$)/;
    await expect(brand, "The homepage header should use Inter").toHaveCSS(
      "font-family",
      interFamily,
    );
    await expect(main, "The homepage main area should use Inter").toHaveCSS(
      "font-family",
      interFamily,
    );
    await expect
      .poll(
        () =>
          page.evaluate(() =>
            Array.from(document.fonts).some(
              (font) =>
                font.family.replace(/^["']|["']$/g, "") === "Inter" &&
                font.status === "loaded",
            ),
          ),
        { message: "Inter should load successfully" },
      )
      .toBe(true);
  });

  await test.step("keeps desktop navigation links", async () => {
    await expect(brand).toHaveAttribute("href", "/");
    await expect(navigation).toBeVisible();
    for (const [name, href] of homeLinks) {
      await expect(navigation.getByRole("link", { name })).toHaveAttribute(
        "href",
        href,
      );
    }

  });

  for (const width of headerWidths) {
    await test.step(`fits the header at ${width}px`, async () => {
      await page.setViewportSize({ width, height: 800 });
      await expect(brand).toBeInViewport();
      if (width < desktopBreakpoint) {
        await expect(menuButton).toBeInViewport();
        await expect(navigation).toBeHidden();
      } else {
        await expect(navigation).toBeInViewport();
        await expect(menuButton).toBeHidden();
      }
      await expect
        .poll(() => page.evaluate(() => document.documentElement.scrollWidth))
        .toBeLessThanOrEqual(width);
    });
  }

  await testInfo.attach("desktop-header", {
    body: await banner.screenshot({ animations: "disabled" }),
    contentType: "image/png",
  });

  await test.step("opens and dismisses navigation on narrow screens", async () => {
    await page.setViewportSize({ width: 320, height: 700 });
    await expect(navigation).toBeHidden();
    await expect(brand).toBeInViewport();

    await brand.focus();
    await page.keyboard.press("Tab");
    await expect(menuButton).toBeFocused();
    await expect(menuButton).toHaveCSS("box-shadow", /rgba?\(/);
    await page.keyboard.press("Enter");

    const menu = page.getByRole("menu");
    await expect(menu).toBeVisible();
    for (const [name, href] of homeLinks) {
      await expect(menu.getByRole("menuitem", { name })).toHaveAttribute(
        "href",
        href,
      );
    }

    await testInfo.attach("mobile-navigation", {
      body: await page.screenshot({ animations: "disabled" }),
      contentType: "image/png",
    });

    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
    await expect(menuButton).toBeFocused();

    await menuButton.click();
    await menu.getByRole("menuitem", { name: "Pricing" }).click();
    await expect(page).toHaveURL(/#pricing$/);
    await expect(menu).toBeHidden();

    await page.setViewportSize({ width: 767, height: 750 });
    await menuButton.click();
    await expect(menu).toBeVisible();
    await page.setViewportSize({ width: 768, height: 750 });
    await expect(navigation).toBeVisible();
    await expect(menu).toBeHidden();
    await page.setViewportSize({ width: 320, height: 700 });
    await expect(menuButton).toHaveAttribute("aria-expanded", "false");
    await expect(menu).toBeHidden();

    await expect
      .poll(
        () =>
          page.evaluate(
            () => document.documentElement.scrollWidth - window.innerWidth,
          ),
        { message: "The homepage should not scroll horizontally at 320px" },
      )
      .toBeLessThanOrEqual(0);
  });
});

test.describe("touch navigation", () => {
  test.use({
    hasTouch: true,
    isMobile: true,
    viewport: { width: 390, height: 844 },
  });

  test("opens a home link and closes the menu after a tap", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Main navigation" }).tap();

    const menu = page.getByRole("menu");
    await menu.getByRole("menuitem", { name: "Contact" }).tap();
    await expect(page).toHaveURL(/#contact$/);
    await expect(menu).toBeHidden();
  });
});
