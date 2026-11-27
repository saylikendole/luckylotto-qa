import { Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class WalletPage extends BasePage {
  get screen(): Locator { return this.byTestId('wallet-screen'); }
  get balance(): Locator { return this.byTestId('wallet-balance'); }
  get remaining(): Locator { return this.byTestId('limit-remaining'); }
  get amountInput(): Locator { return this.byTestId('deposit-amount'); }
  get error(): Locator { return this.byTestId('deposit-error'); }
  get success(): Locator { return this.byTestId('deposit-success'); }

  async deposit(amount: number | string): Promise<void> {
    await this.amountInput.fill(String(amount));
    await this.byTestId('deposit-submit').click();
  }
}
