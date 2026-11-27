// Test data lives in one place, so a change to a demo account is a one-line fix.
export const PASSWORD = 'Lucky123!';

export const users = {
  adult: { email: 'player@luckylotto.test', password: PASSWORD, name: 'Alex', startingBalance: 100 },
  underage: { email: 'teen@luckylotto.test', password: PASSWORD },
  onBreak: { email: 'onbreak@luckylotto.test', password: PASSWORD },
} as const;

export const messages = {
  badLogin: 'Email or password is incorrect.',
  underage: 'You must be 18 or older to play.',
  onBreak: /You are on a break until \d{4}-\d{2}-\d{2}\./,
  dailyTicketLimit: 'You can buy at most 5 tickets per day.',
  pickSeven: 'Pick exactly 7 numbers.',
  alreadySeven: 'You have already picked 7 numbers. Remove one first.',
  minDeposit: 'The minimum deposit is 10 kr.',
} as const;

export const LUCKY_NUMBERS = [3, 7, 12, 19, 24, 31, 36];
