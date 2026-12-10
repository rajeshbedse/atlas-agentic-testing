import { expect, type Page } from '@playwright/test';
export class HomePage {
  constructor(private readonly page: Page) {}
  async open() { await this.page.goto('index.htm'); }
  async verifyLoginForm() {
    await expect(this.page.getByRole('heading', { name: 'Customer Login' })).toBeVisible();
    await expect(this.page.locator('input[name="username"]')).toBeVisible();
    await expect(this.page.locator('input[name="password"]')).toBeVisible();
    await expect(this.page.getByRole('button', { name: 'Log In', exact: true })).toBeVisible();
  }
}
