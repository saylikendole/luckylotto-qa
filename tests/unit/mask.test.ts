import { describe, expect, it } from 'vitest';
import { mask } from '../../scripts/mask.mjs';

describe('masking personal data before it is sent to an AI tool', () => {
  it('masks a real-looking email but keeps fake .test emails', () => {
    expect(mask('Contact jens.hansen@gmail.com or player@luckylotto.test')).toBe(
      'Contact [EMAIL] or player@luckylotto.test',
    );
  });

  it('masks a Danish CPR number with or without the dash', () => {
    expect(mask('CPR 010190-1234 and 0101901234')).toBe('CPR [CPR] and [CPR]');
  });

  it('masks a card number', () => {
    expect(mask('Card 4111 1111 1111 1111 was used')).toBe('Card [CARD] was used');
  });

  it('leaves ordinary amounts and lottery numbers alone', () => {
    expect(mask('Deposit 500 kr, numbers 3, 7, 12, 19, 24, 31, 36')).toBe(
      'Deposit 500 kr, numbers 3, 7, 12, 19, 24, 31, 36',
    );
  });
});
