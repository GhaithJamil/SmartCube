import { Page, expect } from '@playwright/test';

export class SignInPage {
  constructor(private page: Page) {}

  private get username()  { return this.page.locator('[name="username"]'); }
  private get password()  { return this.page.locator('[name="password"]'); }
  private get signOnBtn() { return this.page.locator('[name="signon"]'); }

  async openLink() {
    await this.page.goto('https://petstore.octoperf.com/actions/Account.action?signonForm=');
    await expect(this.signOnBtn).toBeVisible();
  }

  async login(user: string, pass: string) {
    await this.username.fill(user);
    await this.password.fill(pass);
    await this.signOnBtn.click();
  }
}
