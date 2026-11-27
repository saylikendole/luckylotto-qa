import { describe, expect, it } from 'vitest';
import { login, MSG_BAD_LOGIN, MSG_UNDERAGE } from '../../src/logic/auth';
import { createDemoAccounts, DEMO_PASSWORD } from '../../src/logic/users';

const now = new Date('2026-11-26T10:00:00Z');
const accounts = createDemoAccounts(now);

describe('login', () => {
  it('lets an adult player in', () => {
    const r = login(accounts, 'player@luckylotto.test', DEMO_PASSWORD, now);
    expect(r.ok).toBe(true);
  });

  it('ignores case and spaces in the email', () => {
    expect(login(accounts, '  Player@LuckyLotto.test ', DEMO_PASSWORD, now).ok).toBe(true);
  });

  it('gives the same message for a wrong password and an unknown email', () => {
    expect(login(accounts, 'player@luckylotto.test', 'wrong', now)).toEqual({ ok: false, error: MSG_BAD_LOGIN });
    expect(login(accounts, 'nobody@luckylotto.test', DEMO_PASSWORD, now)).toEqual({ ok: false, error: MSG_BAD_LOGIN });
  });

  it('blocks a 17-year-old', () => {
    expect(login(accounts, 'teen@luckylotto.test', DEMO_PASSWORD, now)).toEqual({ ok: false, error: MSG_UNDERAGE });
  });

  it('blocks a player who is on a break and shows the end date', () => {
    const r = login(accounts, 'onbreak@luckylotto.test', DEMO_PASSWORD, now);
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.error).toMatch(/^You are on a break until \d{4}-\d{2}-\d{2}\./);
  });

  it('does not reveal the break or age to someone with the wrong password', () => {
    expect(login(accounts, 'teen@luckylotto.test', 'wrong', now)).toEqual({ ok: false, error: MSG_BAD_LOGIN });
    expect(login(accounts, 'onbreak@luckylotto.test', 'wrong', now)).toEqual({ ok: false, error: MSG_BAD_LOGIN });
  });

  it('lets a player back in once the break has ended', () => {
    const later = new Date(now.getTime() + 11 * 24 * 60 * 60 * 1000);
    expect(login(accounts, 'onbreak@luckylotto.test', DEMO_PASSWORD, later).ok).toBe(true);
  });
});
