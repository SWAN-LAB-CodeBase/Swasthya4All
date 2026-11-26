import { expect, test, type Page } from "@playwright/test";

const isMobile = (page: Page) => (page.viewportSize()?.width ?? 0) < 1024;

// Any console error (hydration, CSP, runtime, failed request) fails the test.
let errors: string[] = [];

test.beforeEach(async ({ page }) => {
  errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  await page.goto("/");
});

test.afterEach(() => {
  expect(errors, "console/page errors").toEqual([]);
});

test("has the event identity, title and confirmed dates", async ({ page }) => {
  await expect(page).toHaveTitle(/Swasthya4All/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Swasthya4All");
  await expect(page.locator("#top")).toContainText("15 & 16 December 2026");
  await expect(page.locator("#top")).toContainText("Agartala, Tripura, India");
  await expect(
    page.locator("#top").getByRole("definition").filter({ hasText: "SWAN Lab, IIT Kharagpur" }),
  ).toBeVisible();
});

test("every in-page link resolves to an element on the page", async ({ page }) => {
  const hrefs = await page
    .locator('a[href^="#"]')
    .evaluateAll((links) => [...new Set(links.map((a) => a.getAttribute("href")!))]);
  expect(hrefs.length).toBeGreaterThan(0);
  for (const href of hrefs) {
    await expect(page.locator(href), `target for ${href}`).toHaveCount(1);
  }
});

test("never leaks internal planning notes or unapproved claims", async ({ page }) => {
  const text = (await page.locator("body").innerText()).toLowerCase();
  for (const leak of [
    "spoc",
    "playbook",
    "internal",
    "c5 ",
    "comsoft",
    "usd",
    "tbd",
    "lorem",
  ]) {
    expect(text, `body contains "${leak}"`).not.toContain(leak);
  }
});

test("the hero links to the workshop highlights", async ({ page }) => {
  await page.locator("#top").getByRole("link", { name: "View the highlights" }).click();
  await expect(page).toHaveURL(/#highlights$/);
  await expect(page.locator("#highlights")).toBeInViewport();
});

test("the workshop page omits competition sections and links", async ({ page }) => {
  for (const id of ["tracks", "ideathon", "apply", "prizes", "challenge-topics"]) {
    await expect(page.locator(`#${id}, a[href="#${id}"]`)).toHaveCount(0);
  }
});

test("desktop navigation scrolls to sections", async ({ page }) => {
  test.skip(isMobile(page), "desktop only");
  const nav = page.getByRole("navigation", { name: "Primary" });
  for (const [label, id] of [
    ["Highlights", "#highlights"],
    ["FAQ", "#faq"],
    ["Overview", "#overview"],
  ]) {
    await nav.getByRole("link", { name: label }).click();
    await expect(page.locator(id)).toBeInViewport();
  }
});

test("mobile menu opens, navigates and dismisses", async ({ page }) => {
  test.skip(!isMobile(page), "mobile only");
  const toggle = page.getByRole("button", { name: "Open menu" });
  const menu = page.getByRole("navigation", { name: "Mobile" });

  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(menu).toBeHidden();

  await toggle.click();
  const close = page.getByRole("button", { name: "Close menu" });
  await expect(close).toHaveAttribute("aria-expanded", "true");
  await expect(menu).toBeVisible();

  // Escape closes and returns focus to the toggle.
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await expect(toggle).toBeFocused();

  // Tapping outside closes.
  await toggle.click();
  await expect(menu).toBeVisible();
  await page.mouse.click(20, 700);
  await expect(menu).toBeHidden();

  // Choosing a link navigates and closes.
  await toggle.click();
  await menu.getByRole("link", { name: "Highlights" }).click();
  await expect(menu).toBeHidden();
  await expect(page.locator("#highlights")).toBeInViewport();
});

test("the provisional programme is removed", async ({ page }) => {
  await expect(page.locator('#programme, a[href="#programme"]')).toHaveCount(0);
});

test("FAQ disclosures open and close from the keyboard", async ({ page }) => {
  const item = page.locator("#faq-workshop-focus");
  const summary = item.locator("summary");
  await expect(item).not.toHaveAttribute("open");
  await summary.focus();
  await page.keyboard.press("Enter");
  await expect(item).toHaveAttribute("open", "");
  await expect(item).toContainText("healthcare access in tribal and underserved rural communities");
  await page.keyboard.press("Space");
  await expect(item).not.toHaveAttribute("open");
});

test("skip link moves focus to the main content", async ({ page }) => {
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to content" });
  await expect(skip).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#main$/);
});

test("serves security headers", async ({ request }) => {
  const res = await request.get("/");
  const headers = res.headers();
  expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'");
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
  expect(headers["x-powered-by"]).toBeUndefined();
});

test("unknown paths render the not-found page", async ({ page }) => {
  const res = await page.goto("/does-not-exist");
  expect(res?.status()).toBe(404);
  // The browser logs the intended 404 response itself; nothing else is allowed.
  errors = errors.filter((e) => !e.includes("status of 404"));
  await expect(page.getByRole("link", { name: /Back to Swasthya4All/ })).toBeVisible();
});
