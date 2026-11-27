import { Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class ResponsibleGamingPage extends BasePage {
  get screen(): Locator { return this.byTestId('responsible-screen'); }
  get currentLimit(): Locator { return this.byTestId('limit-current'); }
  get pendingLimit(): Locator { return this.byTestId('limit-pending'); }
  get limitMessage(): Locator { return this.byTestId('limit-message'); }
  get breakWarning(): Locator { return this.byTestId('break-warning'); }

  async setWeeklyLimit(amount: number | string): Promise<void> {
    await this.byTestId('limit-input').fill(String(amount));
    await this.byTestId('limit-save').click();
  }

  async startBreak(): Promise<void> { await this.byTestId('break-start').click(); }
  async confirmBreak(): Promise<void> { await this.byTestId('break-confirm').click(); }
  async cancelBreak(): Promise<void> { await this.byTestId('break-cancel').click(); }
}
