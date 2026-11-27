import { test, expect } from '../fixtures/test';
import { CheckoutPage } from '../pages/CheckoutPage';
import { checkoutInfo } from '../fixtures/users';

const ITEMS = ['Sauce Labs Backpack', 'Sauce Labs Bolt T-Shirt'];

test.describe('Checkout', () => {
  test.beforeEach(async ({ loggedIn, cartPage }) => {
    for (const item of ITEMS) await loggedIn.addToCart(item);
    await loggedIn.openCart();
    await cartPage.checkout();
  });

  test('full purchase flow completes @smoke', async ({ checkoutPage, page }) => {
    await checkoutPage.fillInfo(checkoutInfo);
    await expect(page).toHaveURL(/checkout-step-two/);
    await checkoutPage.finishButton.click();
    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
    await expect(page.getByTestId('shopping-cart-badge')).toBeHidden();
  });

  test('order summary totals are calculated correctly', async ({ checkoutPage, page }) => {
    await checkoutPage.fillInfo(checkoutInfo);
    await expect(page).toHaveURL(/checkout-step-two/);
    await expect(checkoutPage.itemPrices).toHaveCount(ITEMS.length);
    const prices = (await checkoutPage.itemPrices.allTextContents()).map(CheckoutPage.money);
    const itemSum = prices.reduce((a, b) => a + b, 0);

    const subtotal = CheckoutPage.money((await checkoutPage.subtotal.textContent())!);
    const tax = CheckoutPage.money((await checkoutPage.tax.textContent())!);
    const total = CheckoutPage.money((await checkoutPage.total.textContent())!);

    expect(subtotal).toBeCloseTo(itemSum, 2);
    expect(tax).toBeCloseTo(Math.round(subtotal * 0.08 * 100) / 100, 2); // 8% tax, rounded to cents
    expect(total).toBeCloseTo(subtotal + tax, 2);
  });

  const missingFieldCases = [
    { field: 'first name', info: { lastName: 'T', postalCode: '1' }, error: 'First Name is required' },
    { field: 'last name', info: { firstName: 'D', postalCode: '1' }, error: 'Last Name is required' },
    { field: 'postal code', info: { firstName: 'D', lastName: 'T' }, error: 'Postal Code is required' },
  ];
  for (const c of missingFieldCases) {
    test(`validation: missing ${c.field}`, async ({ checkoutPage }) => {
      await checkoutPage.fillInfo(c.info);
      await expect(checkoutPage.error).toContainText(c.error);
    });
  }
});
