import { expect, test } from '../fixtures';
import { messages, users } from '../data/test-data';

test.describe('Responsible gaming @responsible-gaming', () => {
  test('lowering the weekly limit applies at once and the wallet follows it @smoke', async ({ loggedIn, responsiblePage, walletPage }) => {
    await loggedIn.goToResponsibleGaming();
    await responsiblePage.setWeeklyLimit(300);

    await expect(responsiblePage.limitMessage).toHaveText('Your weekly limit is now 300 kr.');
    await expect(responsiblePage.currentLimit).toHaveText('Weekly deposit limit: 300 kr');

    await responsiblePage.backToLobby();
    await loggedIn.goToWallet();
    await expect(walletPage.remaining).toHaveText('You can deposit 300 kr more this week (limit 300 kr).');
    await walletPage.deposit(301);
    await expect(walletPage.error).toContainText('exceeds your weekly deposit limit');
  });

  test('raising the weekly limit waits 24 hours', async ({ loggedIn, responsiblePage }) => {
    await loggedIn.goToResponsibleGaming();
    await responsiblePage.setWeeklyLimit(1000);

    await expect(responsiblePage.limitMessage).toHaveText('Your new limit of 1000 kr will apply in 24 hours.');
    await expect(responsiblePage.currentLimit).toHaveText('Weekly deposit limit: 500 kr');
    await expect(responsiblePage.pendingLimit).toContainText('Pending increase to 1000 kr');
  });

  test('a limit outside 10-10000 kr is refused', async ({ loggedIn, responsiblePage }) => {
    await loggedIn.goToResponsibleGaming();
    await responsiblePage.setWeeklyLimit(5);

    await expect(responsiblePage.limitMessage).toHaveText('The limit must be between 10 and 10000 kr.');
    await expect(responsiblePage.currentLimit).toHaveText('Weekly deposit limit: 500 kr');
  });

  test('cancelling a break keeps the player logged in', async ({ loggedIn, responsiblePage }) => {
    await loggedIn.goToResponsibleGaming();
    await responsiblePage.startBreak();
    await expect(responsiblePage.breakWarning).toBeVisible();

    await responsiblePage.cancelBreak();

    await expect(responsiblePage.breakWarning).toBeHidden();
    await expect(responsiblePage.screen).toBeVisible();
  });

  test('taking a break logs the player out and blocks the next login', async ({ loggedIn, responsiblePage, loginPage }) => {
    await loggedIn.goToResponsibleGaming();
    await responsiblePage.startBreak();
    await responsiblePage.confirmBreak();

    await expect(loginPage.screen).toBeVisible();
    await expect(loginPage.notice).toHaveText(messages.onBreak);

    await loginPage.login(users.adult.email, users.adult.password);
    await expect(loginPage.error).toHaveText(messages.onBreak);
  });
});
