import { describe, expect, it } from 'vitest';
import {
  ageOn,
  canBuyTicket,
  changeWeeklyLimit,
  isAdult,
  quickPick,
  remainingDeposit,
  validateDeposit,
  validateTicketNumbers,
} from '../../src/logic/rules';

// Unit tests sit at the bottom of the test pyramid: fast, many, and focused on the rules.
// Test design techniques used: boundary value analysis (BVA), equivalence partitioning (EP),
// and a decision table for the weekly-limit change rule.

describe('age check (BVA around the 18th birthday)', () => {
  const birth = new Date(2008, 5, 15); // 15 June 2008

  it('is 17 the day before the 18th birthday', () => {
    expect(ageOn(birth, new Date(2026, 5, 14))).toBe(17);
    expect(isAdult(birth, new Date(2026, 5, 14))).toBe(false);
  });

  it('is 18 on the 18th birthday', () => {
    expect(isAdult(birth, new Date(2026, 5, 15))).toBe(true);
  });

  it('is 18 the day after the 18th birthday', () => {
    expect(isAdult(birth, new Date(2026, 5, 16))).toBe(true);
  });
});

describe('ticket numbers (EP + BVA)', () => {
  it('accepts exactly 7 unique numbers within 1-36', () => {
    expect(validateTicketNumbers([1, 2, 3, 4, 5, 6, 36])).toEqual({ ok: true });
  });

  it.each([
    ['6 numbers (one too few)', [1, 2, 3, 4, 5, 6], 'Pick exactly 7 numbers.'],
    ['8 numbers (one too many)', [1, 2, 3, 4, 5, 6, 7, 8], 'Pick exactly 7 numbers.'],
    ['0 is below the range', [0, 2, 3, 4, 5, 6, 7], 'Numbers must be between 1 and 36.'],
    ['37 is above the range', [1, 2, 3, 4, 5, 6, 37], 'Numbers must be between 1 and 36.'],
    ['a decimal number', [1.5, 2, 3, 4, 5, 6, 7], 'Numbers must be between 1 and 36.'],
    ['a duplicate number', [1, 1, 3, 4, 5, 6, 7], 'Each number can only be picked once.'],
  ])('rejects %s', (_name, numbers, error) => {
    expect(validateTicketNumbers(numbers as number[])).toEqual({ ok: false, error });
  });
});

describe('buying a ticket', () => {
  it('is allowed with exactly the ticket price (10 kr) in the wallet', () => {
    expect(canBuyTicket(10, 0)).toEqual({ ok: true });
  });

  it('is refused with 9 kr in the wallet', () => {
    expect(canBuyTicket(9, 0).ok).toBe(false);
  });

  it('allows the 5th ticket of the day but not the 6th', () => {
    expect(canBuyTicket(100, 4)).toEqual({ ok: true });
    expect(canBuyTicket(100, 5)).toEqual({ ok: false, error: 'You can buy at most 5 tickets per day.' });
  });

  it('checks the daily limit before the balance', () => {
    expect(canBuyTicket(0, 5)).toEqual({ ok: false, error: 'You can buy at most 5 tickets per day.' });
  });
});

describe('deposits (BVA on min, max and the weekly limit)', () => {
  it.each([
    [9, false],
    [10, true],
    [500, true],
    [501, false],
  ])('deposit of %i kr with a 500 kr limit -> allowed: %s', (amount, allowed) => {
    expect(validateDeposit(amount, 500, 0).ok).toBe(allowed);
  });

  it('refuses more than 5000 kr in one deposit even with a high limit', () => {
    expect(validateDeposit(5001, 10000, 0)).toEqual({ ok: false, error: 'The maximum single deposit is 5000 kr.' });
  });

  it('counts earlier deposits this week against the limit', () => {
    expect(remainingDeposit(500, 450)).toBe(50);
    expect(validateDeposit(60, 500, 450)).toEqual({
      ok: false,
      error: 'This exceeds your weekly deposit limit. You can deposit 50 kr more this week.',
    });
  });

  it('never shows a negative remaining amount', () => {
    expect(remainingDeposit(300, 450)).toBe(0);
  });
});

describe('changing the weekly limit (decision table)', () => {
  const now = new Date('2026-11-26T10:00:00Z');

  it('lowering the limit applies immediately', () => {
    expect(changeWeeklyLimit(500, 300, now)).toEqual({ ok: true, kind: 'immediate', newLimit: 300 });
  });

  it('raising the limit waits 24 hours', () => {
    const r = changeWeeklyLimit(500, 1000, now);
    expect(r).toEqual({ ok: true, kind: 'pending', newLimit: 1000, effectiveAt: new Date('2026-11-27T10:00:00Z') });
  });

  it('the same limit is refused', () => {
    expect(changeWeeklyLimit(500, 500, now).ok).toBe(false);
  });

  it.each([9, 10001, NaN, 12.5])('refuses an invalid limit of %s', (value) => {
    expect(changeWeeklyLimit(500, value, now).ok).toBe(false);
  });
});

describe('quick pick', () => {
  it('always returns 7 unique, sorted numbers within 1-36', () => {
    for (let run = 0; run < 200; run++) {
      const numbers = quickPick();
      expect(validateTicketNumbers(numbers)).toEqual({ ok: true });
      expect([...numbers].sort((a, b) => a - b)).toEqual(numbers);
    }
  });

  it('is repeatable when the random source is fixed', () => {
    let i = 0;
    const seq = [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.99];
    expect(quickPick(() => seq[i++])).toEqual([1, 4, 8, 11, 15, 19, 36]);
  });
});
