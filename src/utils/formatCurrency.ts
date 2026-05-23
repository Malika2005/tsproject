import { ShopConfig } from '../config/appConfig';

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: ShopConfig.CURRENCY
  }).format(value);
}