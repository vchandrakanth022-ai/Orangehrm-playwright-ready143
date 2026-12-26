import { test, expect } from '../src/fixtures/test';

test.describe('OrangeHRM module navigation', () => {
  test('PIM module opens', async ({ page, loggedIn }) => {
    await page.getByRole('link', { name: 'PIM', exact: true }).click();
    await expect(page).toHaveURL(/pim\/viewEmployeeList/);
  });

  test('Leave module opens', async ({ page, loggedIn }) => {
    await page.getByRole('link', { name: 'Leave', exact: true }).click();
    await expect(page).toHaveURL(/leave\/viewLeaveList/);
  });

  test('Recruitment module opens', async ({ page, loggedIn }) => {
    await page.getByRole('link', { name: 'Recruitment', exact: true }).click();
    await expect(page).toHaveURL(/recruitment\/viewCandidates/);
  });

  test('Admin module opens', async ({ page, loggedIn }) => {
    await page.getByRole('link', { name: 'Admin', exact: true }).click();
    await expect(page).toHaveURL(/admin\/viewSystemUsers/);
  });
});