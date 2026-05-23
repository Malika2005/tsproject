import { ALL_CATEGORIES, products } from './data/products';
import type { OrderDetails, SearchCategory, SearchParams } from './models/types';
import { CartService } from './services/cartService';
import { OrderService } from './services/orderService';
import { ProductService } from './services/productService';
import { CartView } from './ui/cartView';
import { getRequiredElement } from './ui/dom';
import { OrderFormView } from './ui/orderForm';
import { ProductListView } from './ui/productList';
import { formatCurrency } from './utils/formatCurrency';
import { isBlank } from './utils/validation';

export class ShoppingCartApp {
  private readonly productService = new ProductService(products);
  private readonly cartService = new CartService();
  private readonly orderService = new OrderService();

  private productListView: ProductListView | null = null;
  private cartView: CartView | null = null;
  private orderFormView: OrderFormView | null = null;

  public constructor(private readonly root: HTMLElement) {}

  public init(): void {
    this.root.innerHTML = this.getLayoutTemplate();

    this.productListView = new ProductListView(
      getRequiredElement<HTMLElement>('#product-list', this.root),
      this.handleAddToBasket
    );

    this.cartView = new CartView(
      getRequiredElement<HTMLElement>('#cart-list', this.root),
      this.handleDeleteFromBasket,
      this.handleAmountChange,
      this.handleOpenOrderForm
    );

    this.orderFormView = new OrderFormView(
      getRequiredElement<HTMLElement>('#order-form-container', this.root),
      this.handleSubmitOrder
    );

    this.bindEvents();
    this.renderProducts();
    this.updateCartButton();
  }

  private getLayoutTemplate(): string {
    return `
      <div class="app-shell">
        <header class="app-header">
          <div>
            <p class="eyebrow">Vanilla TypeScript</p>
            <h1>Shopping Cart</h1>
          </div>

          <button id="view-basket" type="button" class="secondary-button" hidden>
            Basket (<span id="cart-count">0</span>)
          </button>
        </header>

        <p id="status-message" class="status-message" aria-live="polite"></p>

        <section id="products-section">
          <form id="search-form" class="search-form" novalidate>
            <div class="field">
              <label for="search-query">Search products</label>
              <input
                id="search-query"
                name="query"
                type="text"
                placeholder="Search by name or description"
              />
            </div>

            <div class="field">
              <label for="category-filter">Category</label>
              <select id="category-filter" name="category">
                ${this.getCategoryOptions()}
              </select>
            </div>

            <div class="field">
              <label for="max-price">Maximum price</label>
              <input
                id="max-price"
                name="maxPrice"
                type="number"
                min="0"
                step="0.01"
                placeholder="Example: 50"
              />
            </div>

            <div class="search-form__actions">
              <button type="submit" class="primary-button">Search</button>
              <button id="reset-search" type="button" class="secondary-button">Reset</button>
            </div>
          </form>

          <div class="section-title">
            <h2>Products</h2>
          </div>

          <div id="product-list"></div>
        </section>

        <section id="basket-section" hidden>
          <div class="section-title section-title--with-action">
            <h2>Basket</h2>
            <button id="back-to-products" type="button" class="secondary-button">
              Back to Products
            </button>
          </div>

          <div id="cart-list"></div>
          <div id="order-form-container"></div>
        </section>
      </div>
    `;
  }

  private getCategoryOptions(): string {
    const categories: SearchCategory[] = ['All', ...ALL_CATEGORIES];

    return categories
      .map((category) => `<option value="${category}">${category}</option>`)
      .join('');
  }

  private bindEvents(): void {
    const searchForm = getRequiredElement<HTMLFormElement>('#search-form', this.root);
    const resetButton = getRequiredElement<HTMLButtonElement>('#reset-search', this.root);
    const basketButton = getRequiredElement<HTMLButtonElement>('#view-basket', this.root);
    const backButton = getRequiredElement<HTMLButtonElement>('#back-to-products', this.root);

    searchForm.addEventListener('submit', (event) => {
      event.preventDefault();

      if (!this.validateSearchText()) {
        return;
      }

      this.renderProducts();
    });

    resetButton.addEventListener('click', () => {
      searchForm.reset();
      this.renderProducts();
      this.showStatus('Search filters were reset.', 'info');
    });

    basketButton.addEventListener('click', () => {
      this.showBasketPage();
    });

    backButton.addEventListener('click', () => {
      this.showProductsPage();
    });
  }

  private validateSearchText(): boolean {
    const searchInput = getRequiredElement<HTMLInputElement>('#search-query', this.root);

    if (searchInput.value.length > 0 && isBlank(searchInput.value)) {
      searchInput.setCustomValidity('Search must contain visible characters.');
      searchInput.reportValidity();
      return false;
    }

    searchInput.setCustomValidity('');
    return true;
  }

  private renderProducts(): void {
    const params = this.getSearchParams();
    const filteredProducts = this.productService.search(params);

    this.productListView?.render(filteredProducts);
  }

  private getSearchParams(): SearchParams {
    const queryInput = getRequiredElement<HTMLInputElement>('#search-query', this.root);
    const categorySelect = getRequiredElement<HTMLSelectElement>('#category-filter', this.root);
    const maxPriceInput = getRequiredElement<HTMLInputElement>('#max-price', this.root);

    const maxPriceText = maxPriceInput.value.trim();
    const parsedMaxPrice = maxPriceText.length === 0 ? null : Number(maxPriceText);

    return {
      query: queryInput.value,
      category: this.getSelectedCategory(categorySelect.value),
      maxPrice:
        parsedMaxPrice !== null && Number.isFinite(parsedMaxPrice) && parsedMaxPrice >= 0
          ? parsedMaxPrice
          : null
    };
  }

  private getSelectedCategory(value: string): SearchCategory {
    if (value === 'All') {
      return 'All';
    }

    if ((ALL_CATEGORIES as readonly string[]).includes(value)) {
      return value as SearchCategory;
    }

    return 'All';
  }

  private handleAddToBasket = (productId: string): void => {
    const product = this.productService.findById(productId);

    if (product === null) {
      this.showStatus('Product was not found.', 'error');
      return;
    }

    this.cartService.add(product);
    this.updateCartButton();
    this.showStatus(`${product.name} was added to the basket.`, 'success');
  };

  private handleDeleteFromBasket = (productId: string): void => {
    this.cartService.remove(productId);
    this.renderBasket();
    this.updateCartButton();
    this.showStatus('Product was removed from the basket.', 'info');
  };

  private handleAmountChange = (productId: string, amount: number): void => {
    try {
      this.cartService.updateAmount(productId, amount);
      this.renderBasket();
      this.updateCartButton();
      this.showStatus('Basket amount was updated.', 'success');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to update basket amount.';
      this.showStatus(message, 'error');
    }
  };

  private handleOpenOrderForm = (): void => {
    this.orderFormView?.render();
  };

  private handleSubmitOrder = (details: OrderDetails): void => {
    try {
      const order = this.orderService.createOrder(this.cartService.getItems(), details);

      this.cartService.clear();
      this.orderFormView?.hide();
      this.renderBasket();
      this.updateCartButton();

      this.showStatus(
        `Order ${order.id} was created successfully. Total: ${formatCurrency(order.total)}.`,
        'success'
      );
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to create order.';
      this.showStatus(message, 'error');
    }
  };

  private showProductsPage(): void {
    const productsSection = getRequiredElement<HTMLElement>('#products-section', this.root);
    const basketSection = getRequiredElement<HTMLElement>('#basket-section', this.root);

    productsSection.hidden = false;
    basketSection.hidden = true;
    this.orderFormView?.hide();
  }

  private showBasketPage(): void {
    const productsSection = getRequiredElement<HTMLElement>('#products-section', this.root);
    const basketSection = getRequiredElement<HTMLElement>('#basket-section', this.root);

    productsSection.hidden = true;
    basketSection.hidden = false;
    this.renderBasket();
  }

  private renderBasket(): void {
    this.cartView?.render(this.cartService.getItems(), this.cartService.getTotal());
  }

  private updateCartButton(): void {
    const basketButton = getRequiredElement<HTMLButtonElement>('#view-basket', this.root);
    const cartCount = getRequiredElement<HTMLElement>('#cart-count', this.root);

    cartCount.textContent = String(this.cartService.getCount());
    basketButton.hidden = !this.cartService.hasItems();
  }

  private showStatus(message: string, type: 'success' | 'error' | 'info'): void {
    const status = getRequiredElement<HTMLElement>('#status-message', this.root);

    status.textContent = message;
    status.className = `status-message status-message--${type}`;
  }
}