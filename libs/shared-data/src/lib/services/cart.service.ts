import { Injectable, signal, computed } from '@angular/core';

export interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image?: string;
}

@Injectable({ providedIn: 'root' })
export class CartService {
  private itemsSignal = signal<CartItem[]>([]);

  readonly items = this.itemsSignal.asReadonly();
  readonly itemCount = computed(() =>
    this.itemsSignal().reduce((sum, item) => sum + item.quantity, 0)
  );
  readonly total = computed(() =>
    this.itemsSignal().reduce((sum, item) => sum + item.price * item.quantity, 0)
  );

  addItem(item: Omit<CartItem, 'quantity'>): void {
    const items = this.itemsSignal();
    const existing = items.find(i => i.id === item.id);

    if (existing) {
      this.updateQuantity(item.id, existing.quantity + 1);
    } else {
      this.itemsSignal.set([...items, { ...item, quantity: 1 }]);
    }
    this.saveToStorage();
  }

  removeItem(id: number): void {
    this.itemsSignal.set(this.itemsSignal().filter(item => item.id !== id));
    this.saveToStorage();
  }

  updateQuantity(id: number, quantity: number): void {
    if (quantity <= 0) {
      this.removeItem(id);
      return;
    }

    this.itemsSignal.set(
      this.itemsSignal().map(item =>
        item.id === id ? { ...item, quantity } : item
      )
    );
    this.saveToStorage();
  }

  clearCart(): void {
    this.itemsSignal.set([]);
    localStorage.removeItem('cart');
  }

  loadFromStorage(): void {
    const stored = localStorage.getItem('cart');
    if (stored) {
      try {
        this.itemsSignal.set(JSON.parse(stored));
      } catch {
        this.clearCart();
      }
    }
  }

  private saveToStorage(): void {
    localStorage.setItem('cart', JSON.stringify(this.itemsSignal()));
  }
}
