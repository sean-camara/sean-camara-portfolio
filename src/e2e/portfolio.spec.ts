import { existsSync } from "node:fs";
import { resolve } from "node:path";
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const slugs = [
  "aghimuan",
  "yhans",
  "rmv",
  "reserve",
  "viora",
  "academia",
  "flowmoney",
  "shelflife",
  "applyph",
];
test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
});
test("identity, work order, resume, and verified contact links", async ({
  page,
  request,
}) => {
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Sean John Camara",
      exact: true,
    }),
  ).toBeVisible();
  await expect(page.locator(".hero-role")).toContainText(
    "Full-Stack Web & Android Developer",
  );
  await expect(page.locator(".location")).toContainText(
    "Quezon City, Philippines",
  );
  await expect(page.locator("#contact")).toContainText(
    "Available immediately for fully remote, non-voice roles",
  );
  await expect(page.locator(".project-chapter h3")).toHaveText([
    "The Reserve & Reserve Desk",
    "Yhan’s Catering Services",
    "ShelfLife",
  ]);
  const indexLinks = page.locator(".index-row").getByRole("link");
  const indexTitles = [
    "Aghimuan Creatives",
    "RMV Stainless Steel Fabrication",
    "Viora",
    "AcademiaZen",
    "FlowMoney",
    "ApplyPH",
  ];
  await expect(indexLinks).toHaveCount(indexTitles.length);
  for (const [index, title] of indexTitles.entries())
    await expect(indexLinks.nth(index)).toHaveAccessibleName(title);
  await expect(
    page.locator("#project-reserve .project-evidence"),
  ).toContainText("one lead and one notification");
  await expect(page.locator("#skills h3")).toHaveText([
    "Data & CRM",
    "Testing",
    "Development",
    "AI Tools",
  ]);
  expect(
    await page
      .locator("#experience")
      .evaluate((section) =>
        Boolean(
          section.compareDocumentPosition(
            document.getElementById("skills") ?? section,
          ) & Node.DOCUMENT_POSITION_FOLLOWING,
        ),
      ),
  ).toBe(true);
  const portrait = page.locator(".hero-portrait-frame img");
  await expect(portrait).toHaveAttribute("src", "/assets/sean-profile.webp");
  await expect(portrait).toBeVisible();
  const covers = page.locator(".project-chapter .project-media img");
  const originalCovers = [
    "/assets/reserve-desk/admin-leads.png",
    "/assets/optimized/yhans-catering-showcase.webp",
    "/assets/shelflife-showcase.webp",
  ];
  await expect(covers).toHaveCount(originalCovers.length);
  for (const [index, source] of originalCovers.entries())
    await expect(covers.nth(index)).toHaveAttribute("src", source);
  for (const image of [portrait, ...(await covers.all())]) {
    await image.scrollIntoViewIfNeeded();
    await expect(image).toBeVisible();
    await expect
      .poll(() =>
        image.evaluate(
          (el: HTMLImageElement) => el.complete && el.naturalWidth > 0,
        ),
      )
      .toBe(true);
  }
  for (const [name, file] of [
    ["Developer résumé", "Sean_John_Camara_Resume.pdf"],
    ["Data & QA résumé", "Sean_John_Camara_Data_QA_Resume.pdf"],
  ]) {
    const link = page.locator(".hero").getByRole("link", { name });
    await expect(link).toHaveAttribute("href", `/${file}`);
    await expect(link).toHaveAttribute("download", "");
    const resume = await request.get(`/${file}`);
    expect(resume.status()).toBe(200);
    expect((await resume.body()).subarray(0, 4).toString()).toBe("%PDF");
    expect(existsSync(resolve("public", file))).toBe(true);
  }
  await expect(page.locator('a[href="#"]')).toHaveCount(0);
  await expect(
    page.getByRole("link", {
      name: "Email Sean at camara.sean13@gmail.com",
      exact: true,
    }),
  ).toHaveAttribute("href", "mailto:camara.sean13@gmail.com");
  await expect(page.getByRole("link", { name: /LinkedIn/ })).toHaveAttribute(
    "href",
    "https://www.linkedin.com/in/sean-john-camara-ab78a3321/",
  );
  const experience = page
    .getByRole("navigation", { name: "Primary navigation" })
    .getByRole("link", { name: "Experience" });
  await experience.focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#experience$/);
  await expect(page.locator("#experience")).toBeFocused();
});
test("mobile menu fits short screens, closes on Escape, and handles anchor navigation", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const toggle = page.locator(".mobile-menu summary");
  const panel = page.getByRole("navigation", { name: "Mobile navigation" });
  await toggle.click();
  await expect(panel).toBeVisible();
  await expect(panel.getByRole("link")).toHaveText([
    "Work",
    "Experience",
    "Capabilities",
    "About",
    "Contact",
    "Developer résumé ↓",
  ]);
  await expect(page.locator("#page-content")).not.toHaveAttribute("inert", "");
  expect(
    await page.evaluate(() => getComputedStyle(document.body).overflowY),
  ).not.toBe("hidden");
  await page.keyboard.press("Tab");
  await expect(panel.getByRole("link", { name: "Work" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(toggle).toBeFocused();
  await expect(panel).toBeHidden();
  await page.setViewportSize({ width: 844, height: 390 });
  await toggle.click();
  expect(
    await panel.evaluate(
      (element) => element.scrollHeight <= element.clientHeight,
    ),
  ).toBe(true);
  await panel.getByRole("link", { name: "Experience" }).click();
  await expect(page).toHaveURL(/#experience$/);
  await expect(panel).toBeHidden();
  await expect(page.locator("#experience")).toBeFocused();
});
test("case-study navigation, direct URLs, back, and page metadata", async ({
  page,
}) => {
  await page
    .getByRole("link", { name: "View Reserve Desk", exact: true })
    .click();
  await expect(page).toHaveURL(/\/work\/reserve\/?$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "The Reserve & Reserve Desk",
  );
  await expect(page).toHaveTitle(
    "The Reserve & Reserve Desk | Sean John Camara",
  );
  await expect(page.locator(".case-evidence")).toContainText(
    "one lead and one notification",
  );
  await expect(page.locator(".case-cover img")).toHaveAttribute(
    "src",
    "/assets/reserve-desk/admin-leads.png",
  );
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://seanjohncamara.vercel.app/work/reserve/",
  );
  await page.goBack();
  await expect(page.locator("#projects")).toBeVisible();
  for (const slug of slugs) {
    await page.goto(`/work/${slug}/`);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    for (const id of ["problem", "approach", "implementation", "delivery"])
      await expect(page.locator(`#${id}`)).toBeVisible();
    await expect(page.locator(".case-pagination a")).toHaveCount(2);
  }
});
test("unknown paths render the static 404 and valid projects redirect to their canonical URL", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  const response = await page.goto("/work/unknown/");
  expect(response?.status()).toBe(404);
  await expect(page.locator("h1")).toHaveText("Page not found.");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    "content",
    "noindex, follow",
  );
  await page.locator(".not-found a").click();
  await expect(page.locator("#projects")).toBeInViewport();
  await page.goto("/work/reserve");
  await expect(page).toHaveURL(/\/work\/reserve\/$/);
  await expect(page.locator("h1")).toHaveText("The Reserve & Reserve Desk");
  expect(errors).toEqual([]);
});

test("walkthrough cycles through project screenshots in both directions", async ({
  page,
}) => {
  await page.goto("/work/reserve/");
  const controls = page.locator(".gallery-controls");
  await expect(controls).toContainText("1 / 12");
  await controls.getByRole("button", { name: "Next screenshot" }).click();
  await expect(controls).toContainText("2 / 12");
  await expect(page.locator(".case-gallery").nth(1)).toBeInViewport();
  await controls.getByRole("button", { name: "Previous screenshot" }).click();
  await expect(controls).toContainText("1 / 12");
  await controls.getByRole("button", { name: "Previous screenshot" }).click();
  await expect(controls).toContainText("12 / 12");
});

test("email copy reports real success and preserves a fallback on failure", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.getByRole("button", { name: "Copy email", exact: true }).click();
  await expect(page.getByRole("status")).toHaveText("Email copied.");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    "camara.sean13@gmail.com",
  );
  await page.reload();
  await page.evaluate(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: () => Promise.reject(new Error("Denied")) },
      configurable: true,
    });
  });
  await page.getByRole("button", { name: "Copy email", exact: true }).click();
  await expect(page.getByRole("status")).toContainText("Couldn’t copy.");
  await expect(page.locator(".contact-email")).toHaveAttribute(
    "href",
    "mailto:camara.sean13@gmail.com",
  );
});
test("keyboard skip link and reduced motion keep content accessible", async ({
  page,
}) => {
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Skip to content" }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#main-content")).toBeFocused();
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
  await expect(page.locator(".intro-screen")).toHaveCount(0);
});
for (const viewport of [
  { width: 320, height: 568 },
  { width: 375, height: 812 },
  { width: 390, height: 844 },
  { width: 430, height: 932 },
  { width: 1280, height: 800 },
  { width: 1920, height: 1080 },
  { width: 768, height: 1024 },
  { width: 1024, height: 768 },
  { width: 1440, height: 1000 },
  { width: 844, height: 390 },
]) {
  test(`responsive reflow ${viewport.width}×${viewport.height}`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    if (viewport.width <= 390 || viewport.height <= 390) {
      await page.goto("/");
      await expect(
        page.getByText("Quezon City, Philippines", { exact: true }).first(),
      ).toBeVisible();
      await expect(page.locator(".hero-statement")).toBeInViewport({
        ratio: 1,
      });
      await expect(
        page.getByRole("link", { name: "Explore work", exact: true }),
      ).toBeInViewport({ ratio: 1 });
    }
    if (viewport.width <= 390) {
      const copy = await page.locator(".hero-copy").boundingBox();
      const portrait = await page.locator(".hero-portrait-frame").boundingBox();
      if (!copy || !portrait) throw new Error("Missing hero content");
      expect(copy.y + copy.height).toBeLessThanOrEqual(portrait.y);
      for (const link of await page.locator(".hero a").all()) {
        expect((await link.boundingBox())?.height ?? 0).toBeGreaterThanOrEqual(
          44,
        );
      }
    }
    for (const route of ["/", "/work/reserve/", "/work/rmv/"]) {
      await page.goto(route);
      await expect
        .poll(() =>
          page.evaluate(
            () => document.documentElement.scrollWidth <= window.innerWidth,
          ),
        )
        .toBe(true);
      const overflow = await page
        .locator("h1,h2,h3,p")
        .evaluateAll((elements) =>
          elements
            .filter((el) => {
              const r = el.getBoundingClientRect();
              return r.width > 0 && (r.right > innerWidth + 1 || r.left < -1);
            })
            .map((el) => el.textContent),
        );
      expect(overflow).toEqual([]);
    }
  });
}
test("all pages prerender useful content without JavaScript", async ({
  browser,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
  });
  const page = await context.newPage();
  for (const route of ["/", ...slugs.map((slug) => `/work/${slug}/`)]) {
    await page.goto(`http://127.0.0.1:4180${route}`);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    if (route !== "/") await expect(page.locator(".case-story")).toBeVisible();
    await expect(page.locator(".contact-email")).toBeVisible();
  }
  await page.goto("http://127.0.0.1:4180/");
  await page.locator(".mobile-menu summary").click();
  await expect(page.locator(".mobile-panel")).toBeVisible();
  await context.close();
});
test("media failure shows an honest fallback", async ({ page }) => {
  await page.route("**/assets/reserve-desk/admin-leads.png", (route) =>
    route.abort(),
  );
  await page.reload();
  await page.locator("#project-reserve").scrollIntoViewIfNeeded();
  await expect(
    page.locator("#project-reserve .media-unavailable"),
  ).toContainText("Image unavailable");
  await expect(
    page.getByRole("link", { name: "View Reserve Desk", exact: true }),
  ).toBeVisible();
});
test("@a11y homepage, menu, and all case studies have no WCAG A/AA violations", async ({
  page,
}) => {
  for (const path of ["/", ...slugs.map((slug) => `/work/${slug}/`)]) {
    await page.goto(path);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(results.violations, path).toEqual([]);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator(".mobile-menu summary").click();
  expect(
    (
      await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
        .analyze()
    ).violations,
  ).toEqual([]);
});
test("the portrait survives a missing model and live motion changes", async ({
  page,
}) => {
  const portrait = page.locator(".portrait img");
  const frame = page.locator(".hero-portrait-frame canvas");
  const model = "**/assets/portrait-frame.bin";
  await page.route(model, (route) => route.abort());
  const failed = page.waitForEvent("requestfailed", (request) =>
    request.url().endsWith("portrait-frame.bin"),
  );
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await failed;
  await expect(portrait).toBeVisible();
  await expect(frame).not.toHaveAttribute("data-rendered", "true");
  await expect(page.locator("html")).toHaveClass(/lenis/);
  await page.mouse.wheel(0, 420);
  await expect
    .poll(() => page.evaluate(() => window.scrollY))
    .toBeGreaterThan(300);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator("html")).not.toHaveClass(/lenis/);
  await expect(portrait).toBeVisible();
  await expect(page.locator(".chapter-images").first()).not.toHaveAttribute(
    "style",
    /transform:/,
  );
});

test("production browser smoke and visual evidence", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.reload();
  for (const image of await page.locator("img").all()) {
    await image.scrollIntoViewIfNeeded();
    await expect
      .poll(() =>
        image.evaluate(
          (el: HTMLImageElement) => el.complete && el.naturalWidth > 0,
        ),
      )
      .toBe(true);
  }
  for (const id of [
    "home",
    "projects",
    "project-yhans",
    "project-reserve",
    "project-index",
    "skills",
    "about",
    "experience",
    "certifications",
    "contact",
  ]) {
    const section = page.locator(`#${id}`);
    await section.scrollIntoViewIfNeeded();
    await section.screenshot({
      path: `output/playwright/cinematic/desktop-${id}.png`,
      animations: "disabled",
    });
  }
  await page.evaluate(() => scrollTo(0, 0));
  await page.screenshot({
    path: "output/playwright/cinematic/after-full-desktop.png",
    fullPage: true,
    animations: "disabled",
  });
  await page.screenshot({
    path: "output/playwright/cinematic/after-desktop.png",
    animations: "disabled",
  });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.reload();
  for (const image of await page.locator("img").all()) {
    await image.scrollIntoViewIfNeeded();
    await expect
      .poll(() =>
        image.evaluate(
          (el: HTMLImageElement) => el.complete && el.naturalWidth > 0,
        ),
      )
      .toBe(true);
  }
  await page.evaluate(() => scrollTo(0, 0));
  await page.screenshot({
    path: "output/playwright/cinematic/after-mobile.png",
    animations: "disabled",
  });
  await page.screenshot({
    path: "output/playwright/cinematic/after-full-mobile.png",
    fullPage: true,
    animations: "disabled",
  });
  await page.locator(".mobile-menu summary").click();
  await page.screenshot({
    path: "output/playwright/cinematic/mobile-menu.png",
    animations: "disabled",
  });
  await page.keyboard.press("Escape");
  await page
    .getByRole("link", { name: "View Reserve Desk", exact: true })
    .click();
  await expect(page.locator(".case-header h1")).toHaveText(
    "The Reserve & Reserve Desk",
  );
  await page.screenshot({
    path: "output/playwright/cinematic/mobile-case-reserve.png",
    animations: "disabled",
    timeout: 5000,
  });
  await page.locator(".case-back").click();
  await expect(page.locator("#project-reserve")).toBeInViewport();
  for (const slug of slugs.slice(0, 3)) {
    await page.goto(`/work/${slug}/`);
    await page.screenshot({
      path: `output/playwright/cinematic/mobile-case-${slug}.png`,
      animations: "disabled",
    });
  }
  expect(errors).toEqual([]);
});
