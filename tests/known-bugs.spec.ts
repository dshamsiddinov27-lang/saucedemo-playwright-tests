import { test, expect } from '../fixtures/test';
import { users, PASSWORD } from '../fixtures/users';

/**
 * saucedemo ships intentionally broken users. These tests document the defects
 * with test.fail(): the suite stays green, and if a bug is ever "fixed" the
 * test turns red so the expectation gets revisited.
 */
test.describe('Known defects (problem_user)', () => {
  test.beforeEach(async ({ loginPage, inventoryPage }) => {
    await loginPage.open();
    await loginPage.login(users.problem, PASSWORD);
    await inventoryPage.expectLoaded();
  });

  test('BUG: all products show the same image', async ({ inventoryPage }) => {
    test.fail(true, 'problem_user: every product renders the same placeholder image');
    const srcs = await inventoryPage.items.locator('img').evaluateAll((imgs) =>
      imgs.map((i) => i.getAttribute('src')),
    );
    expect(new Set(srcs).size).toBe(srcs.length);
  });

  test('BUG: sorting does not change product order', async ({ inventoryPage }) => {
    test.fail(true, 'problem_user: sort dropdown has no effect');
    await inventoryPage.sortBy('za');
    const names = await inventoryPage.getNames();
    expect(names).toEqual([...names].sort((a, b) => b.localeCompare(a)));
  });
});
