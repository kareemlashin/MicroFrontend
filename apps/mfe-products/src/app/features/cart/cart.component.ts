import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="cart">
      <h1>Shopping Cart</h1>

      @if (cartItems.length === 0) {
        <div class="empty-cart">
          <span class="empty-icon">🛒</span>
          <p>Your cart is empty</p>
          <a href="/products" class="btn-continue">Continue Shopping</a>
        </div>
      } @else {
        <div class="cart-content">
          <div class="cart-items">
            @for (item of cartItems; track item.id) {
              <div class="cart-item">
                <div class="item-image">{{ item.image }}</div>
                <div class="item-details">
                  <h3>{{ item.name }}</h3>
                  <p class="item-price">\${{ item.price.toFixed(2) }}</p>
                </div>
                <div class="item-quantity">
                  <button (click)="updateQuantity(item, -1)">-</button>
                  <span>{{ item.quantity }}</span>
                  <button (click)="updateQuantity(item, 1)">+</button>
                </div>
                <div class="item-total">
                  \${{ (item.price * item.quantity).toFixed(2) }}
                </div>
                <button class="btn-remove" (click)="removeItem(item)">✕</button>
              </div>
            }
          </div>

          <div class="cart-summary">
            <h2>Order Summary</h2>
            <div class="summary-row">
              <span>Subtotal</span>
              <span>\${{ subtotal.toFixed(2) }}</span>
            </div>
            <div class="summary-row">
              <span>Shipping</span>
              <span>\${{ shipping.toFixed(2) }}</span>
            </div>
            <div class="summary-row">
              <span>Tax</span>
              <span>\${{ tax.toFixed(2) }}</span>
            </div>
            <hr />
            <div class="summary-row total">
              <span>Total</span>
              <span>\${{ total.toFixed(2) }}</span>
            </div>
            <button class="btn-checkout">Proceed to Checkout</button>
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    .cart {
      padding: 2rem;
      max-width: 1200px;
      margin: 0 auto;
    }
    h1 {
      margin-bottom: 2rem;
      color: #333;
    }
    .empty-cart {
      text-align: center;
      padding: 4rem 2rem;
      background: white;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }
    .empty-icon {
      font-size: 4rem;
    }
    .empty-cart p {
      color: #666;
      margin: 1rem 0;
    }
    .btn-continue {
      display: inline-block;
      padding: 0.75rem 1.5rem;
      background: #007bff;
      color: white;
      text-decoration: none;
      border-radius: 4px;
    }
    .cart-content {
      display: grid;
      grid-template-columns: 1fr 350px;
      gap: 2rem;
    }
    .cart-items {
      background: white;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }
    .cart-item {
      display: flex;
      align-items: center;
      padding: 1.5rem;
      border-bottom: 1px solid #eee;
    }
    .cart-item:last-child {
      border-bottom: none;
    }
    .item-image {
      font-size: 2.5rem;
      margin-right: 1rem;
    }
    .item-details {
      flex: 1;
    }
    .item-details h3 {
      margin: 0 0 0.25rem;
      color: #333;
    }
    .item-price {
      color: #666;
      margin: 0;
    }
    .item-quantity {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    .item-quantity button {
      width: 30px;
      height: 30px;
      border: 1px solid #ddd;
      background: white;
      border-radius: 4px;
      cursor: pointer;
    }
    .item-quantity span {
      width: 30px;
      text-align: center;
    }
    .item-total {
      font-weight: bold;
      color: #333;
      margin: 0 1rem;
      min-width: 80px;
      text-align: right;
    }
    .btn-remove {
      background: none;
      border: none;
      color: #dc3545;
      cursor: pointer;
      font-size: 1.25rem;
    }
    .cart-summary {
      background: white;
      padding: 1.5rem;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      height: fit-content;
    }
    .cart-summary h2 {
      margin-bottom: 1rem;
      color: #333;
    }
    .summary-row {
      display: flex;
      justify-content: space-between;
      padding: 0.75rem 0;
    }
    .summary-row.total {
      font-size: 1.25rem;
      font-weight: bold;
    }
    hr {
      border: none;
      border-top: 1px solid #eee;
      margin: 0.5rem 0;
    }
    .btn-checkout {
      width: 100%;
      padding: 1rem;
      background: #28a745;
      color: white;
      border: none;
      border-radius: 4px;
      font-size: 1rem;
      cursor: pointer;
      margin-top: 1rem;
    }
    .btn-checkout:hover {
      background: #1e7e34;
    }
  `]
})
export class CartComponent {
  cartItems: CartItem[] = [
    { id: 1, name: 'Wireless Headphones', price: 99.99, quantity: 1, image: '🎧' },
    { id: 2, name: 'Smart Watch', price: 249.99, quantity: 2, image: '⌚' },
    { id: 3, name: 'Running Shoes', price: 129.99, quantity: 1, image: '👟' }
  ];

  get subtotal(): number {
    return this.cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }

  get shipping(): number {
    return this.subtotal > 100 ? 0 : 9.99;
  }

  get tax(): number {
    return this.subtotal * 0.08;
  }

  get total(): number {
    return this.subtotal + this.shipping + this.tax;
  }

  updateQuantity(item: CartItem, change: number) {
    const newQty = item.quantity + change;
    if (newQty > 0 && newQty <= 10) {
      item.quantity = newQty;
    }
  }

  removeItem(item: CartItem) {
    this.cartItems = this.cartItems.filter(i => i.id !== item.id);
  }
}
