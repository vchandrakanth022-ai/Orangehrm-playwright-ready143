
import { test, expect } from '../src/fixtures/test';
import { env } from '../src/config/env';

test.describe('OrangeHRM ornageHRM orange hrm Login Tests', () => {

  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('should display the login page', async ({ loginPage }) => {
    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();
  });

  test('should log in with valid credentials', async ({
    loginPage,
    dashboardPage,
  }) => {
    await loginPage.login(env.username, env.password);
    await dashboardPage.expectLoaded();
  });

  test('should display an error for an invalid password', async ({
    loginPage,
  }) => {
    await loginPage.login(env.username, 'InvalidPassword_123');

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText(
      'Invalid credentials'
    );
  });

  test('should display required validation for empty credentials', async ({
    loginPage,
    page,
  }) => {
    await loginPage.login('', '');

    await expect(
      page.getByText('Required', { exact: true })
    ).toHaveCount(2);
  });

  test('should log out successfully', async ({
    loginPage,
    dashboardPage,
    page,
  }) => {
    await loginPage.login(env.username, env.password);
    await dashboardPage.expectLoaded();
    await dashboardPage.logout();

    await expect(page).toHaveURL(/auth\/login/);
    await expect(loginPage.usernameInput).toBeVisible();
  });

});
