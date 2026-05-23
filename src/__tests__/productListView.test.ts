import { describe, expect, it, vi } from 'vitest';
import type { Product } from '../models/types';
import { ProductListView } from '../ui/productList';

const product: Product = {
  id: 'product-1',
  name: 'Keyboard',
  description: 'Mechanical keyboard',
  price: 100,
  category: 'Electronics'
};

describe('ProductListView', () => {
  it('shows "No items" when product list is empty', () => {
    const container = document.createElement('div');
    const view = new ProductListView(container, vi.fn<(productId: string) => void>());

    view.render([]);

    expect(container.textContent).toContain('No items');
  });

  it('renders product data and handles add button click', () => {
    const container = document.createElement('div');
    const onAdd = vi.fn<(productId: string) => void>();
    const view = new ProductListView(container, onAdd);

    view.render([product]);

    const button = container.querySelector<HTMLButtonElement>('.product-card__button');

    expect(container.textContent).toContain('Keyboard');
    expect(container.textContent).toContain('Mechanical keyboard');

    button?.click();

    expect(onAdd).toHaveBeenCalledWith('product-1');
  });
});