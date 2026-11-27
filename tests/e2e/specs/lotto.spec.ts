import { expect, test } from '../fixtures';
import { LUCKY_NUMBERS, messages, users } from '../data/test-data';

test.describe('Lotto tickets', () => {
  test.beforeEach(async ({ loggedIn }) => {
    await loggedIn.goToLotto();
  });

  test('buying a ticket takes 10 kr and shows a ticket ID @smoke', async ({ lottoPage, lobbyPage }) => {
    await lottoPage.buyTicket(LUCKY_NUMBERS);

    await expect(lottoPage.ticketId).toHaveText('Ticket LL-0001 bought');
    await expect(lottoPage.ticketNumbers).toHaveText(`Your numbers: ${LUCKY_NUMBERS.join(', ')}`);
    await expect(lottoPage.balance).toHaveText(`Balance: ${users.adult.startingBalance - 10} kr`);

    await lottoPage.backToLobby();
    await expect(lobbyPage.ticketCount).toHaveText('Tickets bought today: 1');
  });

  test('a picked number is marked as selected and can be removed again', async ({ lottoPage }) => {
    await lottoPage.pick([5]);
    await expect(lottoPage.number(5)).toBeChecked();
    await expect(lottoPage.selectedCount).toHaveText('Selected: 1 / 7');

    await lottoPage.pick([5]);
    await expect(lottoPage.number(5)).not.toBeChecked();
    await expect(lottoPage.selectedCount).toHaveText('Selected: 0 / 7');
  });

  test('a ticket with only 6 numbers cannot be bought', async ({ lottoPage }) => {
    await lottoPage.buyTicket(LUCKY_NUMBERS.slice(0, 6));

    await expect(lottoPage.error).toHaveText(messages.pickSeven);
    await expect(lottoPage.confirmation).toBeHidden();
    await expect(lottoPage.balance).toHaveText(`Balance: ${users.adult.startingBalance} kr`);
  });

  test('an 8th number is refused', async ({ lottoPage }) => {
    await lottoPage.pick(LUCKY_NUMBERS);
    await lottoPage.pick([1]);

    await expect(lottoPage.error).toHaveText(messages.alreadySeven);
    await expect(lottoPage.selectedCount).toHaveText('Selected: 7 / 7');
  });

  test('quick pick selects exactly 7 numbers', async ({ lottoPage }) => {
    await lottoPage.quickPick();

    await expect(lottoPage.selectedCount).toHaveText('Selected: 7 / 7');
  });

  test('clear removes all picked numbers', async ({ lottoPage }) => {
    await lottoPage.pick(LUCKY_NUMBERS);
    await lottoPage.clear();

    await expect(lottoPage.selectedCount).toHaveText('Selected: 0 / 7');
  });

  test('the 6th ticket of the day is refused @responsible-gaming', async ({ lottoPage }) => {
    for (let i = 1; i <= 5; i++) {
      await lottoPage.buyTicket(LUCKY_NUMBERS);
      await expect(lottoPage.ticketId).toHaveText(`Ticket LL-000${i} bought`);
    }

    await lottoPage.buyTicket(LUCKY_NUMBERS);

    await expect(lottoPage.error).toHaveText(messages.dailyTicketLimit);
    await expect(lottoPage.balance).toHaveText(`Balance: ${users.adult.startingBalance - 50} kr`);
  });
});
