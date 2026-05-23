import { describe, expect, it, vi } from 'vitest';
import type { OrderDetails } from '../models/types';
import { OrderFormView } from '../ui/orderForm';

describe('OrderFormView', () => {
  it('renders validation errors and blocks invalid submit', () => {
    const container = document.createElement('div');
    const onSubmit = vi.fn<(details: OrderDetails) => void>();
    const view = new OrderFormView(container, onSubmit);

    view.render();

    const form = container.querySelector<HTMLFormElement>('#order-form-element');

    form?.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));

    expect(onSubmit).not.toHaveBeenCalled();
    expect(container.textContent).toContain('Person Name must contain visible characters.');
    expect(container.textContent).toContain('Delivery Address must contain visible characters.');
    expect(container.textContent).toContain('Email is required.');
  });

  it('submits sanitized valid form data', () => {
    const container = document.createElement('div');
    const onSubmit = vi.fn<(details: OrderDetails) => void>();
    const view = new OrderFormView(container, onSubmit);

    view.render();

    const nameInput = container.querySelector<HTMLInputElement>('#person-name');
    const addressInput = container.querySelector<HTMLTextAreaElement>('#delivery-address');
    const emailInput = container.querySelector<HTMLInputElement>('#email');
    const commentInput = container.querySelector<HTMLTextAreaElement>('#comment');
    const form = container.querySelector<HTMLFormElement>('#order-form-element');

    if (
      nameInput !== null &&
      addressInput !== null &&
      emailInput !== null &&
      commentInput !== null
    ) {
      nameInput.value = ' Ada Lovelace ';
      addressInput.value = ' London ';
      emailInput.value = ' ada@example.com ';
      commentInput.value = ' Call before delivery ';
    }

    form?.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));

    expect(onSubmit).toHaveBeenCalledWith({
      personName: 'Ada Lovelace',
      deliveryAddress: 'London',
      email: 'ada@example.com',
      comment: 'Call before delivery'
    });
  });

  it('can hide form', () => {
    const container = document.createElement('div');
    const view = new OrderFormView(container, vi.fn<(details: OrderDetails) => void>());

    view.render();
    view.hide();

    expect(container.innerHTML).toBe('');
  });
});