import { test as base, expect } from '@playwright/test';
import { users } from './data/test-data';
import { LobbyPage } from './pages/LobbyPage';
import { LoginPage } from './pages/LoginPage';
import { LottoPage } from './pages/LottoPage';
import { ResponsibleGamingPage } from './pages/ResponsibleGamingPage';
import { WalletPage } from './pages/WalletPage';

type Pages = {
  loginPage: LoginPage;
  lobbyPage: LobbyPage;
  lottoPage: LottoPage;
  walletPage: WalletPage;
  responsiblePage: ResponsibleGamingPage;
  /** Opens the app and logs in as the adult demo player. */
  loggedIn: LobbyPage;
};

// Custom fixtures: every test gets ready-made page objects, so specs read like test cases.
export const test = base.extend<Pages>({
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  lobbyPage: async ({ page }, use) => use(new LobbyPage(page)),
  lottoPage: async ({ page }, use) => use(new LottoPage(page)),
  walletPage: async ({ page }, use) => use(new WalletPage(page)),
  responsiblePage: async ({ page }, use) => use(new ResponsibleGamingPage(page)),
  loggedIn: async ({ loginPage, lobbyPage }, use) => {
    await loginPage.open();
    await loginPage.login(users.adult.email, users.adult.password);
    await expect(lobbyPage.screen).toBeVisible();
    await use(lobbyPage);
  },
});

export { expect };
