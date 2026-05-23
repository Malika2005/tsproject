import type { OrderDetails } from '../models/types';
import {
  type FormErrors,
  type OrderFormField,
  type OrderFormInput,
  validateOrderForm
} from '../utils/validation';
import { getRequiredElement } from './dom';

const ORDER_FORM_FIELDS: readonly OrderFormField[] = [
  'personName',
  'deliveryAddress',
  'email',
  'comment'
];

const FIELD_IDS: Record<OrderFormField, string> = {
  personName: 'person-name',
  deliveryAddress: 'delivery-address',
  email: 'email',
  comment: 'comment'
};

export class OrderFormView {
  public constructor(
    private readonly container: HTMLElement,
    private readonly onSubmit: (details: OrderDetails) => void
  ) {}

  public render(): void {
    this.container.innerHTML = `
      <form id="order-form-element" class="order-form" novalidate>
        <h3>Delivery Details</h3>

        <div class="field">
          <label for="person-name">Person Name *</label>
          <input
            id="person-name"
            name="personName"
            type="text"
            autocomplete="name"
            required
            aria-describedby="person-name-error"
          />
          <p id="person-name-error" class="field-error" aria-live="polite"></p>
        </div>

        <div class="field">
          <label for="delivery-address">Delivery Address *</label>
          <textarea
            id="delivery-address"
            name="deliveryAddress"
            rows="3"
            required
            aria-describedby="delivery-address-error"
          ></textarea>
          <p id="delivery-address-error" class="field-error" aria-live="polite"></p>
        </div>

        <div class="field">
          <label for="email">Email *</label>
          <input
            id="email"
            name="email"
            type="email"
            autocomplete="email"
            required
            aria-describedby="email-error"
          />
          <p id="email-error" class="field-error" aria-live="polite"></p>
        </div>

        <div class="field">
          <label for="comment">Comment</label>
          <textarea
            id="comment"
            name="comment"
            rows="3"
            aria-describedby="comment-error"
          ></textarea>
          <p id="comment-error" class="field-error" aria-live="polite"></p>
        </div>

        <button id="submit-order" type="submit" class="primary-button">Submit Order</button>
      </form>
    `;

    const form = getRequiredElement<HTMLFormElement>('#order-form-element', this.container);

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      this.handleSubmit();
    });
  }

  public hide(): void {
    this.container.innerHTML = '';
  }

  private handleSubmit(): void {
    const validation = validateOrderForm(this.readInput());

    this.renderErrors(validation.errors);

    if (!validation.isValid || validation.sanitized === null) {
      return;
    }

    this.onSubmit(validation.sanitized);
  }

  private readInput(): OrderFormInput {
    const personName = getRequiredElement<HTMLInputElement>('#person-name', this.container).value;
    const deliveryAddress = getRequiredElement<HTMLTextAreaElement>(
      '#delivery-address',
      this.container
    ).value;
    const email = getRequiredElement<HTMLInputElement>('#email', this.container).value;
    const comment = getRequiredElement<HTMLTextAreaElement>('#comment', this.container).value;

    return {
      personName,
      deliveryAddress,
      email,
      comment
    };
  }

  private renderErrors(errors: FormErrors): void {
    ORDER_FORM_FIELDS.forEach((field) => {
      const fieldId = FIELD_IDS[field];
      const message = errors[field] ?? '';

      const errorElement = getRequiredElement<HTMLElement>(`#${fieldId}-error`, this.container);
      const control = getRequiredElement<HTMLInputElement | HTMLTextAreaElement>(
        `#${fieldId}`,
        this.container
      );

      errorElement.textContent = message;
      control.setCustomValidity(message);
      control.setAttribute('aria-invalid', message.length > 0 ? 'true' : 'false');
    });
  }
}