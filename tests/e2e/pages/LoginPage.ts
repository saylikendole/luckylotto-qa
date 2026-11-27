import { Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  get screen(): Locator { return this.byTestId('login-screen'); }
  get emailInput(): Locator { return this.byTestId('login-email'); }
  get passwordInput(): Locator { return this.byTestId('login-password'); }
  get submitButton(): Locator { return this.byTestId('login-submit'); }
  get error(): Locator { return this.byTestId('login-error'); }
  get notice(): Locator { return this.byTestId('login-notice'); }

  async open(): Promise<void> {
    await this.page.goto('/');
    await this.screen.waitFor();
  }

  async login(email: string, password: string): Promise<void> {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }
}
