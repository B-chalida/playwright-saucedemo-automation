// @ts-check
const { test, expect } = require('@playwright/test');

test.use({ launchOptions: { slowMo: 1000 } });

test('Login to Sauce Demo', async ({ page }) => {
  // Step 1: Open Website
  await page.goto('https://www.saucedemo.com/');
  await expect(page).toHaveTitle(/Swag Labs/);

  // Step 2: Input Username/Password
  await page.locator('#user-name').fill('standard_user');
  await page.locator('#password').fill('secret_sauce');

  // Step 3: Click Login
  await page.locator('#login-button').click();
  await expect(page).toHaveURL(/inventory.html/);
});
