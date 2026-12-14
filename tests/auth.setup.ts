import { test as setup, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

const authFile = 'playwright/.auth/user.json';

setup('authenticate', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('demo@humanevolution.online', 'demo-password');

  // Wait for post-login marker
  await expect(page.getByRole('navigation', { name: 'Main' })).toBeVisible();
  await expect(page.getByTestId('dashboard-marker')).toBeVisible();

  // Persist auth state for dependent projects
  await page.context().storageState({ path: authFile });
});
