import { describe, expect, it } from 'vitest';
import type { CartItem, OrderDetails } from '../models/types';
import { OrderService } from '../services/orderService';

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

const details: OrderDetails = {
  personName: 'Ada Lovelace',
  deliveryAddress: 'London',
  email: 'ada@example.com',
  comment: 'Call before delivery'
};

describe('OrderService', () => {
  it('creates order from basket items and delivery details', () => {
    const service = new OrderService();
    const order = service.createOrder([item], details);

    expect(order.id).toContain('order-');
    expect(order.total).toBe(200);
    expect(order.items[0]?.product.name).toBe('Keyboard');
    expect(order.details.personName).toBe('Ada Lovelace');
    expect(order.createdAt).toBeInstanceOf(Date);
  });

  it('throws when basket is empty', () => {
    const service = new OrderService();

    expect(() => service.createOrder([], details)).toThrow(
      'Cannot create an order with an empty basket.'
    );
  });

  it('copies order data instead of keeping original references', () => {
    const service = new OrderService();
    const mutableItem: CartItem = {
      product: { ...item.product },
      amount: 1
    };

    const order = service.createOrder([mutableItem], details);
    mutableItem.amount = 9;

    expect(order.items[0]?.amount).toBe(1);
  });
});