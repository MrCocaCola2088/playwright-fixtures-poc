import { test, expect } from '../fixtures/auth.fixture';

/**
 * @site Navigation Context
 * -----------------------------------------------
 * Application: Multi-tenant SaaS Demo (HumanEvolution)
 * Entry:       /login
 * Happy path:  /login → /dashboard → /settings (feature area)
 * Auth flow:   Setup project writes storageState → dependent projects reuse it
 *
 * Key HTML elements & preferred selectors (data-testid / role):
 *   - [data-testid="email-input"]              Login email field
 *   - [data-testid="password-input"]           Login password
 *   - [data-testid="submit-login"]             Login button
 *   - nav[aria-label="Main"]                   Main navigation after login
 *   - [data-testid="dashboard-marker"]         Stable post-login marker
 *   - [data-testid="user-menu"]                User avatar / menu trigger
 *   - [data-testid="tenant-switcher"]          Tenant selector (multi-tenant)
 *   - a[href="/settings"] or role=link name=Settings  Feature link
 *
 * Known dynamic / flaky regions:
 *   - Toast notifications (role="status" or [data-testid="toast"])
 *   - Loading skeletons on dashboard widgets
 *   - Modal dialogs (onboarding, confirmation)
 *   - Tenant switcher dropdown content (async)
 *
 * Agent / MCP notes:
 *   Prefer getByTestId() and getByRole() over CSS/XPath.
 *   Auth is handled by the setup project + storageState; do not re-login in feature tests.
 *   After navigation, wait for [data-testid="dashboard-marker"] or networkidle when safe.
 *   Multi-tenant: always verify current tenant context via [data-testid="tenant-switcher"].
 * -----------------------------------------------
 */

test.describe('Advanced Fixtures – Authenticated SaaS flows', () => {
  test.beforeEach(async ({ page }) => {
    // storageState from setup project is automatically applied
    await page.goto('/dashboard');
  });

  test('dashboard loads with injected page objects and storageState', async ({ dashboardPage }) => {
    await dashboardPage.waitForLoad();
    await expect(dashboardPage.mainNav).toBeVisible();
    await expect(dashboardPage.tenantSwitcher).toBeVisible();
    await expect(page.getByTestId('dashboard-marker')).toBeVisible();
  });

  test('navigate to feature area using documented selectors', async ({ page, dashboardPage }) => {
    await dashboardPage.waitForLoad();
    await page.getByRole('link', { name: /settings/i }).click();
    await expect(page).toHaveURL(/\/settings/);
    await expect(page.getByTestId('settings-header')).toBeVisible();
  });

  test('tenant context is isolated via fixture', async ({ dashboardPage }) => {
    await dashboardPage.waitForLoad();
    const tenantLabel = dashboardPage.tenantSwitcher;
    await expect(tenantLabel).toContainText(/demo-tenant|acme/i);
  });
});
