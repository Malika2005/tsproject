import { ShopConfig } from '../config/appConfig';
import type { OrderDetails, ValidationResult } from '../models/types';

export interface OrderFormInput {
  personName: string;
  deliveryAddress: string;
  email: string;
  comment: string;
}

export type OrderFormField = keyof OrderFormInput;

export interface FormErrors {
  personName?: string;
  deliveryAddress?: string;
  email?: string;
  comment?: string;
}

export interface OrderValidationResult {
  isValid: boolean;
  errors: FormErrors;
  sanitized: OrderDetails | null;
}

export function isBlank(value: string): boolean {
  return value.trim().length === 0;
}

export function isValidEmail(value: string): boolean {
  const trimmedValue = value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  return emailPattern.test(trimmedValue);
}

export function validateAmount(amount: number): ValidationResult {
  const errors: string[] = [];

  if (!Number.isInteger(amount)) {
    errors.push('Amount must be an integer.');
  }

  if (amount < ShopConfig.MIN_AMOUNT || amount > ShopConfig.MAX_AMOUNT) {
    errors.push(`Amount must be between ${ShopConfig.MIN_AMOUNT} and ${ShopConfig.MAX_AMOUNT}.`);
  }

  return {
    isValid: errors.length === 0,
    errors
  };
}

export function validateOrderForm(input: OrderFormInput): OrderValidationResult {
  const errors: FormErrors = {};

  const personName = input.personName.trim();
  const deliveryAddress = input.deliveryAddress.trim();
  const email = input.email.trim();
  const comment = input.comment.trim();

  if (personName.length === 0) {
    errors.personName = 'Person Name must contain visible characters.';
  }

  if (deliveryAddress.length === 0) {
    errors.deliveryAddress = 'Delivery Address must contain visible characters.';
  }

  if (email.length === 0) {
    errors.email = 'Email is required.';
  } else if (!isValidEmail(email)) {
    errors.email = 'Email address must be valid.';
  }

  if (input.comment.length > 0 && comment.length === 0) {
    errors.comment = 'Comment must contain visible characters or be empty.';
  }

  if (Object.keys(errors).length > 0) {
    return {
      isValid: false,
      errors,
      sanitized: null
    };
  }

  const sanitized: OrderDetails =
    comment.length > 0
      ? {
          personName,
          deliveryAddress,
          email,
          comment
        }
      : {
          personName,
          deliveryAddress,
          email
        };

  return {
    isValid: true,
    errors,
    sanitized
  };
}