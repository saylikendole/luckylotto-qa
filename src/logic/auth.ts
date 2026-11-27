import { Account } from './users';
import { BREAK_DAYS, formatDate, isAdult } from './rules';

export type LoginResult = { ok: true; account: Account } | { ok: false; error: string };

export const MSG_BAD_LOGIN = 'Email or password is incorrect.';
export const MSG_UNDERAGE = 'You must be 18 or older to play.';
export const msgOnBreak = (until: Date) => `You are on a break until ${formatDate(until)}. You cannot log in before then.`;

/**
 * Login order matters (and is tested):
 * 1. wrong email/password -> generic message (never reveal which one was wrong)
 * 2. player is on a break -> blocked, show the end date
 * 3. player is under 18   -> blocked
 */
export function login(accounts: Account[], email: string, password: string, now: Date): LoginResult {
  const account = accounts.find((a) => a.email.toLowerCase() === email.trim().toLowerCase());
  if (!account || account.password !== password) return { ok: false, error: MSG_BAD_LOGIN };
  if (account.breakUntil && account.breakUntil > now) return { ok: false, error: msgOnBreak(account.breakUntil) };
  if (!isAdult(account.birthDate, now)) return { ok: false, error: MSG_UNDERAGE };
  return { ok: true, account };
}

export function breakEndDate(now: Date): Date {
  return new Date(now.getTime() + BREAK_DAYS * 24 * 60 * 60 * 1000);
}
