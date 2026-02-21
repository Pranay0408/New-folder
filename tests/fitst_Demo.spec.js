import { test, expect } from "@playwright/test";

test('First Demo Test Case', async ({ page }) => {
  await page.goto("https://www.google.com/");
  await page.waitForTimeout(2000)
  
  // Optional: verify that the page loaded
  await expect(page).toHaveURL(/google/);
});

