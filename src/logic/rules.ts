// Business rules for LuckyLotto.
// Everything here is pure TypeScript (no React), so it can be unit tested quickly with Vitest.

export const TICKET_PRICE = 10; // kr per ticket
export const NUMBERS_PER_TICKET = 7; // pick 7 numbers...
export const MAX_NUMBER = 36; // ...from 1 to 36
export const MAX_TICKETS_PER_DAY = 5;
export const MIN_AGE = 18;
export const MIN_DEPOSIT = 10; // kr
export const MAX_DEPOSIT = 5000; // kr per single deposit
export const DEFAULT_WEEKLY_LIMIT = 500; // kr
export const MIN_WEEKLY_LIMIT = 10;
export const MAX_WEEKLY_LIMIT = 10000;
export const LIMIT_INCREASE_DELAY_HOURS = 24;
export const BREAK_DAYS = 30;

export type Result = { ok: true } | { ok: false; error: string };

const ok: Result = { ok: true };
const fail = (error: string): Result => ({ ok: false, error });

/** Age in whole years on a given date. */
export function ageOn(birthDate: Date, today: Date): number {
  let age = today.getFullYear() - birthDate.getFullYear();
  const hadBirthday =
    today.getMonth() > birthDate.getMonth() ||
    (today.getMonth() === birthDate.getMonth() && today.getDate() >= birthDate.getDate());
  if (!hadBirthday) age -= 1;
  return age;
}

export function isAdult(birthDate: Date, today: Date): boolean {
  return ageOn(birthDate, today) >= MIN_AGE;
}

/** A ticket needs exactly 7 different whole numbers between 1 and 36. */
export function validateTicketNumbers(numbers: number[]): Result {
  if (numbers.some((n) => !Number.isInteger(n) || n < 1 || n > MAX_NUMBER)) {
    return fail(`Numbers must be between 1 and ${MAX_NUMBER}.`);
  }
  if (new Set(numbers).size !== numbers.length) {
    return fail('Each number can only be picked once.');
  }
  if (numbers.length !== NUMBERS_PER_TICKET) {
    return fail(`Pick exactly ${NUMBERS_PER_TICKET} numbers.`);
  }
  return ok;
}

export function canBuyTicket(balance: number, ticketsToday: number): Result {
  if (ticketsToday >= MAX_TICKETS_PER_DAY) {
    return fail(`You can buy at most ${MAX_TICKETS_PER_DAY} tickets per day.`);
  }
  if (balance < TICKET_PRICE) {
    return fail('Not enough money in your wallet. Please deposit first.');
  }
  return ok;
}

/** Remaining amount the player may still deposit this week. */
export function remainingDeposit(weeklyLimit: number, depositedThisWeek: number): number {
  return Math.max(0, weeklyLimit - depositedThisWeek);
}

export function validateDeposit(amount: number, weeklyLimit: number, depositedThisWeek: number): Result {
  if (!Number.isInteger(amount)) return fail('Enter a whole number of kroner.');
  if (amount < MIN_DEPOSIT) return fail(`The minimum deposit is ${MIN_DEPOSIT} kr.`);
  if (amount > MAX_DEPOSIT) return fail(`The maximum single deposit is ${MAX_DEPOSIT} kr.`);
  const remaining = remainingDeposit(weeklyLimit, depositedThisWeek);
  if (amount > remaining) {
    return fail(`This exceeds your weekly deposit limit. You can deposit ${remaining} kr more this week.`);
  }
  return ok;
}

export type LimitChange =
  | { ok: false; error: string }
  | { ok: true; kind: 'immediate'; newLimit: number }
  | { ok: true; kind: 'pending'; newLimit: number; effectiveAt: Date };

/**
 * Responsible-gaming rule: lowering a limit is safer, so it applies at once.
 * Raising a limit only takes effect after a 24-hour cooling-off period.
 */
export function changeWeeklyLimit(current: number, requested: number, now: Date): LimitChange {
  if (!Number.isInteger(requested)) return { ok: false, error: 'Enter a whole number of kroner.' };
  if (requested < MIN_WEEKLY_LIMIT || requested > MAX_WEEKLY_LIMIT) {
    return { ok: false, error: `The limit must be between ${MIN_WEEKLY_LIMIT} and ${MAX_WEEKLY_LIMIT} kr.` };
  }
  if (requested === current) return { ok: false, error: 'That is already your limit.' };
  if (requested < current) return { ok: true, kind: 'immediate', newLimit: requested };
  const effectiveAt = new Date(now.getTime() + LIMIT_INCREASE_DELAY_HOURS * 60 * 60 * 1000);
  return { ok: true, kind: 'pending', newLimit: requested, effectiveAt };
}

/** Pick 7 unique random numbers, sorted. The random source can be replaced in tests. */
export function quickPick(random: () => number = Math.random): number[] {
  const picked = new Set<number>();
  while (picked.size < NUMBERS_PER_TICKET) {
    picked.add(1 + Math.floor(random() * MAX_NUMBER));
  }
  return [...picked].sort((a, b) => a - b);
}

export function formatKr(amount: number): string {
  return `${amount} kr`;
}

export function formatDate(d: Date): string {
  return d.toISOString().slice(0, 10);
}
