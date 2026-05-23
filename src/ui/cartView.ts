import { ShopConfig } from '../config/appConfig';
import type { CartItem } from '../models/types';
import { formatCurrency } from '../utils/formatCurrency';
import { validateAmount } from '../utils/validation';
import { createElement, removeChildren } from './dom';

export class CartView {
  public constructor(
    private readonly container: HTMLElement,
    private readonly onDelete: (productId: string) => void,
    private readonly onAmountChange: (productId: string, amount: number) => void,
    private readonly onOrder: () => void
  ) {}

  public render(items: readonly CartItem[], total: number): void {
    removeChildren(this.container);

    if (items.length === 0) {
      const emptyMessage = createElement('p', {
        className: 'empty-message',
        text: 'Your basket is empty.'
      });

      this.container.append(emptyMessage);
      return;
    }

    const list = createElement('div', {
      className: 'cart-list'
    });

    items.forEach((item) => {
      list.append(this.createCartItem(item));
    });

    const summary = createElement('div', {
      className: 'cart-summary'
    });

    const totalElement = createElement('strong', {
      className: 'cart-summary__total',
      text: `Total: ${formatCurrency(total)}`
    });

    const orderButton = createElement('button', {
      id: 'order-button',
      className: 'primary-button',
      text: 'Order'
    });

    orderButton.type = 'button';
    orderButton.addEventListener('click', this.onOrder);

    summary.append(totalElement, orderButton);
    this.container.append(list, summary);
  }

  private createCartItem(item: CartItem): HTMLElement {
    const article = createElement('article', {
      className: 'cart-item'
    });

    const title = createElement('h3', {
      className: 'cart-item__title',
      text: item.product.name
    });

    const description = createElement('p', {
      className: 'cart-item__description',
      text: item.product.description
    });

    const price = createElement('p', {
      className: 'cart-item__price',
      text: `Price: ${formatCurrency(item.product.price)}`
    });

    const amountWrapper = createElement('div', {
      className: 'field cart-item__amount'
    });

    const amountId = `amount-${item.product.id}`;

    const amountLabel = createElement('label', {
      text: `Amount for ${item.product.name}`
    });

    amountLabel.htmlFor = amountId;

    const amountInput = createElement('input', {
      id: amountId
    });

    amountInput.type = 'number';
    amountInput.min = String(ShopConfig.MIN_AMOUNT);
    amountInput.max = String(ShopConfig.MAX_AMOUNT);
    amountInput.step = '1';
    amountInput.value = String(item.amount);

    amountInput.addEventListener('change', () => {
      const amount = Number(amountInput.value);
      const validation = validateAmount(amount);

      if (!validation.isValid) {
        const message = validation.errors[0] ?? 'Invalid amount.';
        amountInput.setCustomValidity(message);
        amountInput.reportValidity();
        amountInput.value = String(item.amount);
        return;
      }

      amountInput.setCustomValidity('');
      this.onAmountChange(item.product.id, amount);
    });

    amountWrapper.append(amountLabel, amountInput);

    const deleteButton = createElement('button', {
      className: 'danger-button',
      text: 'Delete'
    });

    deleteButton.type = 'button';
    deleteButton.dataset.productId = item.product.id;
    deleteButton.addEventListener('click', () => {
      this.onDelete(item.product.id);
    });

    article.append(title, description, price, amountWrapper, deleteButton);

    return article;
  }
}