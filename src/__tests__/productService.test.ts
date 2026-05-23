import { describe, expect, it } from 'vitest';
import type { Product } from '../models/types';
import { ProductService } from '../services/productService';

const testProducts: readonly Product[] = [
  {
    id: 'one',
    name: 'Gaming Mouse',
    description: 'Fast mouse for gaming',
    price: 45,
    category: 'Electronics'
  },
  {
    id: 'two',
    name: 'Cookbook',
    description: 'Simple home recipes',
    price: 20,
    category: 'Books'
  },
  {
    id: 'three',
    name: 'Running Shoes',
    description: 'Comfortable sports shoes',
    price: 80,
    category: 'Sports'
  }
];

describe('ProductService', () => {
  it('returns all products as copies', () => {
    const service = new ProductService(testProducts);
    const result = service.getAll();

    expect(result).toHaveLength(3);
    expect(result[0]).not.toBe(testProducts[0]);
  });

  it('finds product by id', () => {
    const service = new ProductService(testProducts);

    expect(service.findById('one')?.name).toBe('Gaming Mouse');
    expect(service.findById('missing')).toBeNull();
  });

  it('searches by query', () => {
    const service = new ProductService(testProducts);

    const result = service.search({
      query: 'mouse',
      category: 'All',
      maxPrice: null
    });

    expect(result).toHaveLength(1);
    expect(result[0]?.id).toBe('one');
  });

  it('filters by category and max price', () => {
    const service = new ProductService(testProducts);

    const result = service.search({
      query: '',
      category: 'Books',
      maxPrice: 25
    });

    expect(result).toHaveLength(1);
    expect(result[0]?.id).toBe('two');
  });

  it('returns empty array when nothing matches', () => {
    const service = new ProductService(testProducts);

    const result = service.search({
      query: 'unknown',
      category: 'All',
      maxPrice: null
    });

    expect(result).toEqual([]);
  });
});