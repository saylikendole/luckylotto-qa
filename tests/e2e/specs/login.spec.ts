import { expect, test } from '../fixtures';
import { messages, users } from '../data/test-data';

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
  });

  test('an adult player can log in and sees their balance @smoke', async ({ loginPage, lobbyPage }) => {
    await loginPage.login(users.adult.email, users.adult.password);

    await expect(lobbyPage.welcome).toHaveText(`Welcome, ${users.adult.name}`);
    await expect(lobbyPage.balance).toHaveText(`Balance: ${users.adult.startingBalance} kr`);
  });

  test('a wrong password shows a generic error', async ({ loginPage }) => {
    await loginPage.login(users.adult.email, 'not-the-password');

    await expect(loginPage.error).toHaveText(messages.badLogin);
  });

  test('an unknown email shows the same generic error', async ({ loginPage }) => {
    await loginPage.login('nobody@luckylotto.test', users.adult.password);

    await expect(loginPage.error).toHaveText(messages.badLogin);
  });

  test('a player under 18 is blocked @smoke @responsible-gaming', async ({ loginPage, lobbyPage }) => {
    await loginPage.login(users.underage.email, users.underage.password);

    await expect(loginPage.error).toHaveText(messages.underage);
    await expect(lobbyPage.screen).toBeHidden();
  });

  test('a player on a break is blocked and sees the end date @responsible-gaming', async ({ loginPage }) => {
    await loginPage.login(users.onBreak.email, users.onBreak.password);

    await expect(loginPage.error).toHaveText(messages.onBreak);
  });

  test('logging out returns to the login screen', async ({ loginPage, lobbyPage }) => {
    await loginPage.login(users.adult.email, users.adult.password);
    await lobbyPage.logout();

    await expect(loginPage.screen).toBeVisible();
  });
});
