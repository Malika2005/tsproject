import { describe, expect, it } from 'vitest';
import { ShopConfig } from '../config/appConfig';
import type { Product } from '../models/types';
import { CartService } from '../services/cartService';

const product: Product = {
  id: 'product-1',
  name: 'Keyboard',
  description: 'Mechanical keyboard',
  price: 100,
  category: 'Electronics'
};

describe('CartService', () => {
  it('adds product to basket and increases amount for same product', () => {
    const cart = new CartService();

    cart.add(product);
    cart.add(product);

    const items = cart.getItems();

    expect(items).toHaveLength(1);
    expect(items[0]?.amount).toBe(2);
    expect(cart.getCount()).toBe(2);
    expect(cart.getTotal()).toBe(200);
  });

  it('updates product amount', () => {
    const cart = new CartService();

    cart.add(product);
    cart.updateAmount(product.id, 5);

    expect(cart.getItems()[0]?.amount).toBe(5);
    expect(cart.getTotal()).toBe(500);
  });

  it('removes product from basket', () => {
    const cart = new CartService();

    cart.add(product);
    cart.remove(product.id);

    expect(cart.getItems()).toEqual([]);
    expect(cart.hasItems()).toBe(false);
  });

  it('does not allow invalid amount', () => {
    const cart = new CartService();

    cart.add(product);

    expect(() => cart.updateAmount(product.id, 0)).toThrow(RangeError);
    expect(() => cart.updateAmount(product.id, 1.5)).toThrow(RangeError);
  });

  it('throws when updating a missing product', () => {
    const cart = new CartService();

    expect(() => cart.updateAmount('missing', 1)).toThrow(
      'Product with id "missing" does not exist in the basket.'
    );
  });

  it('caps amount at maximum when repeatedly adding same product', () => {
    const cart = new CartService();

    for (let index = 0; index < ShopConfig.MAX_AMOUNT + 5; index += 1) {
      cart.add(product);
    }

    expect(cart.getItems()[0]?.amount).toBe(ShopConfig.MAX_AMOUNT);
  });

  it('clears basket', () => {
    const cart = new CartService();

    cart.add(product);
    cart.clear();

    expect(cart.getItems()).toHaveLength(0);
  });
});