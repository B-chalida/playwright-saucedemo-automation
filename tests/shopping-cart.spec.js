//@ts-check
const { test, expect } = require('@playwright/test')

test.use({ launchOptions: { slowMo: 1000 } });

test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce')
    await page.locator('#login-button').click();
});

test('Add Product to Cart', async ({ page }) => {
    //Step 1: Add item to Cart
    await page.locator('#add-to-cart-sauce-labs-fleece-jacket').click();
    //Step 2: Verify that the cart item count increments
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
    //Step 3: Navigate to the shopping cart
    await page.locator('.shopping_cart_link').click();
    //Step 4: Verify shopping cart contents (Check if Sauce Labs Fleece Jacket is there)
    await expect(page.locator('.inventory_item_name')).toHaveText('Sauce Labs Fleece Jacket')
})
