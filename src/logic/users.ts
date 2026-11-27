// Demo accounts. This is a fictional app: no real backend, no real money.
// Birth dates are calculated from today so the test data never "ages out".

export type Account = {
  email: string;
  password: string;
  name: string;
  birthDate: Date;
  startingBalance: number;
  breakUntil?: Date; // set when the player has taken a break (self-exclusion)
};

const yearsAgo = (years: number, today = new Date()): Date =>
  new Date(today.getFullYear() - years, today.getMonth(), today.getDate());

export const DEMO_PASSWORD = 'Lucky123!';

export function createDemoAccounts(today = new Date()): Account[] {
  return [
    {
      email: 'player@luckylotto.test',
      password: DEMO_PASSWORD,
      name: 'Alex',
      birthDate: yearsAgo(30, today),
      startingBalance: 100,
    },
    {
      email: 'teen@luckylotto.test',
      password: DEMO_PASSWORD,
      name: 'Sam',
      birthDate: yearsAgo(17, today),
      startingBalance: 0,
    },
    {
      email: 'onbreak@luckylotto.test',
      password: DEMO_PASSWORD,
      name: 'Kim',
      birthDate: yearsAgo(45, today),
      startingBalance: 50,
      breakUntil: new Date(today.getTime() + 10 * 24 * 60 * 60 * 1000),
    },
  ];
}
