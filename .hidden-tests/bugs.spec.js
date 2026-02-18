const { test, expect } = require("@playwright/test");
const path = require("path");

const getPath = (file) => `file://${path.resolve(__dirname, "../", file)}`;

test.describe("Regression Suite: 20 Bug Fix Verifications", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(getPath("index.html"));
  });

  // BUG-001: 404 Broken Link
  test("BUG-001: Contact Page Link is Correct", async ({ page }) => {
    const contactLink = page.locator('nav a:has-text("Contact")');
    await expect(contactLink).toHaveAttribute("href", "pages/contact.html");
  });

  // BUG-002: Login Button Unclickable
  test("BUG-002: Login Button works", async ({ page }) => {
    page.on("dialog", (dialog) => dialog.dismiss());
    const loginBtn = page.locator("#login-btn");
    await expect(loginBtn).toBeEnabled();
    await loginBtn.click();
  });

  // BUG-004: Form Validation
  test("BUG-004: Email Validation Error", async ({ page }) => {
    await page.goto(getPath("pages/contact.html"));
    await page.locator(".submit-btn").click();
    const feedback = page.locator("#form-feedback");
    await expect(feedback).toHaveText(/Error: Invalid Email/);
  });

  // BUG-007 & BUG-016: Cart Count Updating
  test("BUG-016: Cart Count Updates on Adoption", async ({ page }) => {
    await page.goto(getPath("pages/adopt.html"));
    const cartCount = page.locator("#cart-count");
    const firstAdopt = page.locator(".adopt-btn").first();

    await firstAdopt.click();
    await expect(cartCount).toHaveText("1");
  });

  // BUG-009: Console Error check
  test("BUG-009: No Console Errors on Load", async ({ page }) => {
    const errors = [];
    page.on("pageerror", (err) => errors.push(err));
    await page.goto(getPath("index.html"));
    expect(errors.length).toBe(0);
  });

  // BUG-017: Social Media Icons
  test("BUG-017: Social Media Icons are Present", async ({ page }) => {
    await expect(page.locator("#icon-fb")).toBeVisible();
    await expect(page.locator("#icon-tw")).toBeVisible();
  });
});
