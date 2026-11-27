import { expect, test } from '../fixtures';
import { messages, users } from '../data/test-data';

test.describe('Wallet deposits', () => {
  test.beforeEach(async ({ loggedIn }) => {
    await loggedIn.goToWallet();
  });

  test('a valid deposit increases the balance and uses up the weekly limit @smoke', async ({ walletPage }) => {
    await walletPage.deposit(200);

    await expect(walletPage.success).toHaveText('200 kr deposited.');
    await expect(walletPage.balance).toHaveText(`Balance: ${users.adult.startingBalance + 200} kr`);
    await expect(walletPage.remaining).toHaveText('You can deposit 300 kr more this week (limit 500 kr).');
  });

  test('a deposit above the weekly limit is refused @responsible-gaming', async ({ walletPage }) => {
    await walletPage.deposit(501);

    await expect(walletPage.error).toHaveText(
      'This exceeds your weekly deposit limit. You can deposit 500 kr more this week.',
    );
    await expect(walletPage.balance).toHaveText(`Balance: ${users.adult.startingBalance} kr`);
  });

  test('the remaining limit counts earlier deposits', async ({ walletPage }) => {
    await walletPage.deposit(450);
    await walletPage.deposit(60);

    await expect(walletPage.error).toHaveText(
      'This exceeds your weekly deposit limit. You can deposit 50 kr more this week.',
    );
  });

  // Boundary values around the 10 kr minimum and the 500 kr default limit.
  for (const { amount, allowed } of [
    { amount: 9, allowed: false },
    { amount: 10, allowed: true },
    { amount: 500, allowed: true },
  ]) {
    test(`a deposit of ${amount} kr is ${allowed ? 'accepted' : 'refused'}`, async ({ walletPage }) => {
      await walletPage.deposit(amount);
      if (allowed) {
        await expect(walletPage.success).toBeVisible();
      } else {
        await expect(walletPage.error).toHaveText(messages.minDeposit);
      }
    });
  }

  test('text instead of a number is refused', async ({ walletPage }) => {
    await walletPage.deposit('abc');

    await expect(walletPage.error).toHaveText('Enter a whole number of kroner.');
  });

  test('an empty amount is refused', async ({ walletPage }) => {
    await walletPage.deposit('');

    await expect(walletPage.error).toHaveText('Enter an amount.');
  });
});
