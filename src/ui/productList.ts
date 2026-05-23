import type { Product } from '../models/types';
import { formatCurrency } from '../utils/formatCurrency';
import { createElement, removeChildren } from './dom';

export class ProductListView {
  public constructor(
    private readonly container: HTMLElement,
    private readonly onAddToBasket: (productId: string) => void
  ) {}

  public render(products: readonly Product[]): void {
    removeChildren(this.container);

    if (products.length === 0) {
      const emptyMessage = createElement('p', {
        className: 'empty-message',
        text: 'No items'
      });

      this.container.append(emptyMessage);
      return;
    }

    const list = createElement('div', {
      className: 'product-grid'
    });

    products.forEach((product) => {
      list.append(this.createProductCard(product));
    });

    this.container.append(list);
  }

  private createProductCard(product: Product): HTMLElement {
    const card = createElement('article', {
      className: 'product-card'
    });

    const name = createElement('h3', {
      className: 'product-card__title',
      text: product.name
    });

    const description = createElement('p', {
      className: 'product-card__description',
      text: product.description
    });

    const category = createElement('p', {
      className: 'product-card__category',
      text: `Category: ${product.category}`
    });

    const price = createElement('p', {
      className: 'product-card__price',
      text: formatCurrency(product.price)
    });

    const button = createElement('button', {
      className: 'product-card__button',
      text: 'Add to Basket'
    });

    button.type = 'button';
    button.addEventListener('click', () => {
      this.onAddToBasket(product.id);
    });

    card.append(name, description, category, price, button);

    return card;
  }
}