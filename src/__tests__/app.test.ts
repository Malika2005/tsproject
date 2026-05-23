import { describe, expect, it } from 'vitest';
import { ShoppingCartApp } from '../app';

function setupApp(): HTMLElement {
  document.body.innerHTML = '<div id="app"></div>';

  const root = document.querySelector<HTMLElement>('#app');

  if (root === null) {
    throw new Error('Test root was not created.');
  }

  const app = new ShoppingCartApp(root);
  app.init();

  return root;
}

describe('ShoppingCartApp', () => {
  it('renders products on start', () => {
    const root = setupApp();

    expect(root.textContent).toContain('Shopping Cart');
    expect(root.textContent).toContain('Wireless Keyboard');
    expect(root.querySelectorAll('.product-card')).toHaveLength(60);
  });

  it('searches products and resets filters', () => {
    const root = setupApp();

    const searchInput = root.querySelector<HTMLInputElement>('#search-query');
    const searchForm = root.querySelector<HTMLFormElement>('#search-form');
    const resetButton = root.querySelector<HTMLButtonElement>('#reset-search');

    if (searchInput !== null) {
      searchInput.value = 'handbook';
    }

    searchForm?.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));

    expect(root.textContent).toContain('TypeScript Handbook');
    expect(root.querySelectorAll('.product-card')).toHaveLength(1);

    resetButton?.click();

    expect(root.querySelectorAll('.product-card')).toHaveLength(60);
  });

  it('adds product to basket and creates order', () => {
    const root = setupApp();

    const addButton = root.querySelector<HTMLButtonElement>('.product-card__button');
    const basketButton = root.querySelector<HTMLButtonElement>('#view-basket');

    expect(basketButton?.hidden).toBe(true);

    addButton?.click();

    expect(basketButton?.hidden).toBe(false);
    expect(root.querySelector('#cart-count')?.textContent).toBe('1');

    basketButton?.click();

    expect(root.textContent).toContain('Basket');
    expect(root.textContent).toContain('Wireless Keyboard');

    const orderButton = root.querySelector<HTMLButtonElement>('#order-button');
    orderButton?.click();

    const nameInput = root.querySelector<HTMLInputElement>('#person-name');
    const addressInput = root.querySelector<HTMLTextAreaElement>('#delivery-address');
    const emailInput = root.querySelector<HTMLInputElement>('#email');
    const form = root.querySelector<HTMLFormElement>('#order-form-element');

    if (nameInput !== null && addressInput !== null && emailInput !== null) {
      nameInput.value = 'Grace Hopper';
      addressInput.value = 'Arlington';
      emailInput.value = 'grace@example.com';
    }

    form?.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));

    expect(root.textContent).toContain('was created successfully');
    expect(root.querySelector('#cart-count')?.textContent).toBe('0');
  });

  it('deletes product from basket', () => {
    const root = setupApp();

    root.querySelector<HTMLButtonElement>('.product-card__button')?.click();
    root.querySelector<HTMLButtonElement>('#view-basket')?.click();
    root.querySelector<HTMLButtonElement>('[data-product-id="p-001"]')?.click();

    expect(root.textContent).toContain('Your basket is empty.');
  });

  it('changes product amount in basket', () => {
    const root = setupApp();

    root.querySelector<HTMLButtonElement>('.product-card__button')?.click();
    root.querySelector<HTMLButtonElement>('#view-basket')?.click();

    const amountInput = root.querySelector<HTMLInputElement>('#amount-p-001');

    if (amountInput !== null) {
      amountInput.value = '3';
      amountInput.dispatchEvent(new Event('change', { bubbles: true }));
    }

    expect(root.querySelector('#cart-count')?.textContent).toBe('3');
  });
});