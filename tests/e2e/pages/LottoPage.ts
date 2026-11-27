import { Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class LottoPage extends BasePage {
  get screen(): Locator { return this.byTestId('lotto-screen'); }
  get balance(): Locator { return this.byTestId('lotto-balance'); }
  get selectedCount(): Locator { return this.byTestId('lotto-selected-count'); }
  get error(): Locator { return this.byTestId('lotto-error'); }
  get confirmation(): Locator { return this.byTestId('ticket-confirmation'); }
  get ticketId(): Locator { return this.byTestId('ticket-id'); }
  get ticketNumbers(): Locator { return this.byTestId('ticket-numbers'); }

  number(n: number): Locator {
    return this.byTestId(`number-${n}`);
  }

  async pick(numbers: readonly number[]): Promise<void> {
    for (const n of numbers) await this.number(n).click();
  }

  async buy(): Promise<void> { await this.byTestId('lotto-buy').click(); }
  async quickPick(): Promise<void> { await this.byTestId('lotto-quickpick').click(); }
  async clear(): Promise<void> { await this.byTestId('lotto-clear').click(); }

  /** Pick numbers and buy in one step. */
  async buyTicket(numbers: readonly number[]): Promise<void> {
    await this.pick(numbers);
    await this.buy();
  }
}
