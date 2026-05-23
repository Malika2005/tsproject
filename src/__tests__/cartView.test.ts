import { describe, expect, it, vi } from 'vitest';
import type { CartItem } from '../models/types';
import { CartView } from '../ui/cartView';

const item: CartItem = {
  product: {
    id: 'product-1',
    name: 'Keyboard',
    description: 'Mechanical keyboard',
    price: 100,
    category: 'Electronics'
  },
  amount: 2
};

describe('CartView', () => {
  it('shows empty basket message', () => {
    const container = document.createElement('div');
    const view = new CartView(
      container,
      vi.fn<(productId: string) => void>(),
      vi.fn<(productId: string, amount: number) => void>(),
      vi.fn<() => void>()
    );

    view.render([], 0);

    expect(container.textContent).toContain('Your basket is empty.');
  });

  it('renders basket item and handles actions', () => {
    const container = document.createElement('div');
    const onDelete = vi.fn<(productId: string) => void>();
    const onAmountChange = vi.fn<(productId: string, amount: number) => void>();
    const onOrder = vi.fn<() => void>();

    const view = new CartView(container, onDelete, onAmountChange, onOrder);

    view.render([item], 200);

    const amountInput = container.querySelector<HTMLInputElement>('#amount-product-1');
    const deleteButton = container.querySelector<HTMLButtonElement>('[data-product-id="product-1"]');
    const orderButton = container.querySelector<HTMLButtonElement>('#order-button');

    expect(container.textContent).toContain('Keyboard');
    expect(container.textContent).toContain('Total: $200.00');

    if (amountInput !== null) {
      amountInput.value = '3';
      amountInput.dispatchEvent(new Event('change', { bubbles: true }));
    }

    deleteButton?.click();
    orderButton?.click();

    expect(onAmountChange).toHaveBeenCalledWith('product-1', 3);
    expect(onDelete).toHaveBeenCalledWith('product-1');
    expect(onOrder).toHaveBeenCalledTimes(1);
  });

  it('rejects invalid amount in the input', () => {
    const container = document.createElement('div');
    const onAmountChange = vi.fn<(productId: string, amount: number) => void>();

    const view = new CartView(
      container,
      vi.fn<(productId: string) => void>(),
      onAmountChange,
      vi.fn<() => void>()
    );

    view.render([item], 200);

    const amountInput = container.querySelector<HTMLInputElement>('#amount-product-1');

    if (amountInput !== null) {
      amountInput.value = '0';
      amountInput.dispatchEvent(new Event('change', { bubbles: true }));
    }

    expect(onAmountChange).not.toHaveBeenCalled();
    expect(amountInput?.value).toBe('2');
  });
});