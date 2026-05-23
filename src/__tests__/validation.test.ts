import { describe, expect, it } from 'vitest';
import { ShopConfig } from '../config/appConfig';
import {
  isBlank,
  isValidEmail,
  validateAmount,
  validateOrderForm
} from '../utils/validation';

describe('validation utilities', () => {
  it('detects blank strings', () => {
    expect(isBlank('   ')).toBe(true);
    expect(isBlank(' hello ')).toBe(false);
  });

  it('validates email addresses', () => {
    expect(isValidEmail('person@example.com')).toBe(true);
    expect(isValidEmail('invalid-email')).toBe(false);
  });

  it('validates amount range and integer value', () => {
    expect(validateAmount(1).isValid).toBe(true);
    expect(validateAmount(ShopConfig.MAX_AMOUNT + 1).isValid).toBe(false);
    expect(validateAmount(2.5).isValid).toBe(false);
  });

  it('rejects invalid order form values', () => {
    const result = validateOrderForm({
      personName: '   ',
      deliveryAddress: '',
      email: 'wrong',
      comment: '   '
    });

    expect(result.isValid).toBe(false);
    expect(result.sanitized).toBeNull();
    expect(result.errors.personName).toBeDefined();
    expect(result.errors.deliveryAddress).toBeDefined();
    expect(result.errors.email).toBeDefined();
    expect(result.errors.comment).toBeDefined();
  });

  it('sanitizes valid order form values', () => {
    const result = validateOrderForm({
      personName: ' Ada Lovelace ',
      deliveryAddress: ' London ',
      email: ' ada@example.com ',
      comment: ' Please call '
    });

    expect(result.isValid).toBe(true);
    expect(result.sanitized).toEqual({
      personName: 'Ada Lovelace',
      deliveryAddress: 'London',
      email: 'ada@example.com',
      comment: 'Please call'
    });
  });

  it('allows empty optional comment', () => {
    const result = validateOrderForm({
      personName: 'Ada Lovelace',
      deliveryAddress: 'London',
      email: 'ada@example.com',
      comment: ''
    });

    expect(result.isValid).toBe(true);
    expect(result.sanitized).toEqual({
      personName: 'Ada Lovelace',
      deliveryAddress: 'London',
      email: 'ada@example.com'
    });
  });
});