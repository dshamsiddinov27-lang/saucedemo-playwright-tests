import { test, expect } from '../fixtures/test';

test.describe('Inventory: sorting', () => {
  test('sort by name A to Z (default)', async ({ loggedIn }) => {
    const names = await loggedIn.getNames();
    expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b)));
  });

  test('sort by name Z to A', async ({ loggedIn }) => {
    await loggedIn.sortBy('za');
    const names = await loggedIn.getNames();
    expect(names).toEqual([...names].sort((a, b) => b.localeCompare(a)));
  });

  test('sort by price low to high', async ({ loggedIn }) => {
    await loggedIn.sortBy('lohi');
    const prices = await loggedIn.getPrices();
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  test('sort by price high to low', async ({ loggedIn }) => {
    await loggedIn.sortBy('hilo');
    const prices = await loggedIn.getPrices();
    expect(prices).toEqual([...prices].sort((a, b) => b - a));
  });
});

test.describe('Inventory: product details', () => {
  test('opening a product shows the same name and price', async ({ loggedIn, page }) => {
    const name = (await loggedIn.itemNames.first().textContent())!;
    const price = (await loggedIn.itemPrices.first().textContent())!;
    await loggedIn.itemNames.first().click();
    await expect(page).toHaveURL(/inventory-item\.html\?id=\d+/);
    const backButton = page.getByTestId('back-to-products');
    await expect(backButton).toBeVisible(); // details view has rendered
    await expect(page.getByTestId('inventory-item-name')).toHaveText(name);
    await expect(page.getByTestId('inventory-item-price')).toHaveText(price);
    await backButton.click();
    await loggedIn.expectLoaded();
  });

  test('every product has a name, price and image', async ({ loggedIn }) => {
    const count = await loggedIn.items.count();
    for (let i = 0; i < count; i++) {
      const item = loggedIn.items.nth(i);
      await expect(item.getByTestId('inventory-item-name')).not.toBeEmpty();
      await expect(item.getByTestId('inventory-item-price')).toHaveText(/^\$\d+\.\d{2}$/);
      await expect(item.locator('img')).toHaveAttribute('src', /\.jpg$/);
    }
  });
});
