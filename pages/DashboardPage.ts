import { Page, Locator } from '@playwright/test';

export class DashboardPage {
  readonly page: Page;
  readonly mainNav: Locator;
  readonly userMenu: Locator;
  readonly tenantSwitcher: Locator;
  readonly featureLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.mainNav = page.getByRole('navigation', { name: 'Main' });
    this.userMenu = page.getByTestId('user-menu');
    this.tenantSwitcher = page.getByTestId('tenant-switcher');
    this.featureLink = page.getByRole('link', { name: /settings/i });
  }

  async waitForLoad() {
    await this.mainNav.waitFor({ state: 'visible' });
    await this.page.getByTestId('dashboard-marker').waitFor({ state: 'visible' });
  }
}
