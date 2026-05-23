import type { Product, SearchParams } from '../models/types';

export class ProductService {
  private readonly products: Product[];

  public constructor(products: readonly Product[]) {
    this.products = products.map((product) => ({ ...product }));
  }

  public getAll(): Product[] {
    return this.products.map((product) => ({ ...product }));
  }

  public findById(productId: string): Product | null {
    const product = this.products.find((item) => item.id === productId);

    return product === undefined ? null : { ...product };
  }

  public search(params: SearchParams): Product[] {
    const query = params.query.trim().toLowerCase();

    return this.products
      .filter((product) => {
        const matchesQuery =
          query.length === 0 ||
          product.name.toLowerCase().includes(query) ||
          product.description.toLowerCase().includes(query);

        const matchesCategory = params.category === 'All' || product.category === params.category;
        const matchesPrice = params.maxPrice === null || product.price <= params.maxPrice;

        return matchesQuery && matchesCategory && matchesPrice;
      })
      .map((product) => ({ ...product }));
  }
}