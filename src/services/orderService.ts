import type { CartItem, Order, OrderDetails } from '../models/types';

function cloneItems(items: readonly CartItem[]): CartItem[] {
  return items.map((item) => ({
    product: { ...item.product },
    amount: item.amount
  }));
}

function cloneOrderDetails(details: OrderDetails): OrderDetails {
  return details.comment === undefined
    ? {
        personName: details.personName,
        deliveryAddress: details.deliveryAddress,
        email: details.email
      }
    : {
        personName: details.personName,
        deliveryAddress: details.deliveryAddress,
        email: details.email,
        comment: details.comment
      };
}

export class OrderService {
  public createOrder(items: readonly CartItem[], details: OrderDetails): Order {
    if (items.length === 0) {
      throw new Error('Cannot create an order with an empty basket.');
    }

    const total = items.reduce((sum, item) => sum + item.product.price * item.amount, 0);

    return {
      id: this.createOrderId(),
      items: cloneItems(items),
      details: cloneOrderDetails(details),
      total,
      createdAt: new Date()
    };
  }

  private createOrderId(): string {
    const randomPart = Math.random().toString(36).slice(2, 8);

    return `order-${Date.now()}-${randomPart}`;
  }
}