import { Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class LobbyPage extends BasePage {
  get screen(): Locator { return this.byTestId('lobby-screen'); }
  get welcome(): Locator { return this.byTestId('lobby-welcome'); }
  get balance(): Locator { return this.byTestId('lobby-balance'); }
  get ticketCount(): Locator { return this.byTestId('lobby-ticket-count'); }

  async goToLotto(): Promise<void> { await this.byTestId('nav-lotto').click(); }
  async goToWallet(): Promise<void> { await this.byTestId('nav-wallet').click(); }
  async goToResponsibleGaming(): Promise<void> { await this.byTestId('nav-responsible').click(); }
  async logout(): Promise<void> { await this.byTestId('logout').click(); }
}
