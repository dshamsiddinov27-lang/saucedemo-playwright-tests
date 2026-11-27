import { test, expect } from '../fixtures/test';

const BACKPACK = 'Sauce Labs Backpack';
const BIKE_LIGHT = 'Sauce Labs Bike Light';

test.describe('Cart', () => {
  test('adding items updates the cart badge @smoke', async ({ loggedIn }) => {
    await expect(loggedIn.cartBadge).toBeHidden();
    await loggedIn.addToCart(BACKPACK);
    await expect(loggedIn.cartBadge).toHaveText('1');
    await loggedIn.addToCart(BIKE_LIGHT);
    await expect(loggedIn.cartBadge).toHaveText('2');
  });

  test('removing an item from inventory updates the badge', async ({ loggedIn }) => {
    await loggedIn.addToCart(BACKPACK);
    await loggedIn.addToCart(BIKE_LIGHT);
    await loggedIn.removeFromCart(BACKPACK);
    await expect(loggedIn.cartBadge).toHaveText('1');
  });

  test('cart page lists the added items', async ({ loggedIn, cartPage }) => {
    await loggedIn.addToCart(BACKPACK);
    await loggedIn.addToCart(BIKE_LIGHT);
    await loggedIn.openCart();
    await expect(cartPage.itemNames).toHaveText([BACKPACK, BIKE_LIGHT]);
  });

  test('item can be removed on the cart page', async ({ loggedIn, cartPage }) => {
    await loggedIn.addToCart(BACKPACK);
    await loggedIn.openCart();
    await cartPage.remove(BACKPACK);
    await expect(cartPage.items).toHaveCount(0);
    await expect(loggedIn.cartBadge).toBeHidden();
  });

  test('cart keeps items after page reload', async ({ loggedIn, page }) => {
    await loggedIn.addToCart(BACKPACK);
    await page.reload();
    await expect(loggedIn.cartBadge).toHaveText('1');
  });
});
