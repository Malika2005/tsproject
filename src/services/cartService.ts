import { ShopConfig } from '../config/appConfig';
import type { CartItem, Product } from '../models/types';
import { validateAmount } from '../utils/validation';

function cloneCartItem(item: CartItem): CartItem {
  return {
    product: { ...item.product },
    amount: item.amount
  };
}

export class CartService {
  private readonly items = new Map<string, CartItem>();

  public add(product: Product): void {
    const existingItem = this.items.get(product.id);

    if (existingItem === undefined) {
      this.items.set(product.id, {
        product: { ...product },
        amount: ShopConfig.MIN_AMOUNT
      });
      return;
    }

    existingItem.amount = Math.min(existingItem.amount + 1, ShopConfig.MAX_AMOUNT);
  }

  public remove(productId: string): void {
    this.items.delete(productId);
  }

  public updateAmount(productId: string, amount: number): void {
    const validation = validateAmount(amount);

    if (!validation.isValid) {
      throw new RangeError(validation.errors.join(' '));
    }

    const existingItem = this.items.get(productId);

    if (existingItem === undefined) {
      throw new Error(`Product with id "${productId}" does not exist in the basket.`);
    }

    existingItem.amount = amount;
  }

  public getItems(): CartItem[] {
    return Array.from(this.items.values()).map(cloneCartItem);
  }

  public getTotal(): number {
    return this.getItems().reduce((total, item) => total + item.product.price * item.amount, 0);
  }

  public getCount(): number {
    return this.getItems().reduce((count, item) => count + item.amount, 0);
  }

  public hasItems(): boolean {
    return this.items.size > 0;
  }

  public clear(): void {
    this.items.clear();
  }
}