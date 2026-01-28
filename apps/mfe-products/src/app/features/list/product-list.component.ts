import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  rating: number;
}

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="product-list">
      <div class="header">
        <h1>Products</h1>
        <div class="filters">
          <select (change)="filterByCategory($event)">
            <option value="">All Categories</option>
            @for (category of categories; track category) {
              <option [value]="category">{{ category }}</option>
            }
          </select>
        </div>
      </div>

      <div class="products-grid">
        @for (product of filteredProducts; track product.id) {
          <div class="product-card">
            <div class="product-image">
              <span class="image-placeholder">{{ product.image }}</span>
            </div>
            <div class="product-info">
              <span class="category">{{ product.category }}</span>
              <h3>{{ product.name }}</h3>
              <div class="rating">
                @for (star of [1,2,3,4,5]; track star) {
                  <span [class.filled]="star <= product.rating">★</span>
                }
              </div>
              <p class="price">\${{ product.price.toFixed(2) }}</p>
              <button class="btn-add-cart" (click)="addToCart(product)">
                Add to Cart
              </button>
            </div>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .product-list {
      padding: 2rem;
    }
    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2rem;
    }
    h1 {
      color: #333;
    }
    .filters select {
      padding: 0.5rem 1rem;
      border: 1px solid #ddd;
      border-radius: 4px;
      font-size: 1rem;
    }
    .products-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
      gap: 1.5rem;
    }
    .product-card {
      background: white;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      overflow: hidden;
      transition: transform 0.2s, box-shadow 0.2s;
    }
    .product-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    }
    .product-image {
      height: 200px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .image-placeholder {
      font-size: 4rem;
    }
    .product-info {
      padding: 1rem;
    }
    .category {
      color: #666;
      font-size: 0.8rem;
      text-transform: uppercase;
    }
    .product-info h3 {
      margin: 0.5rem 0;
      color: #333;
    }
    .rating {
      color: #ddd;
    }
    .rating .filled {
      color: #ffc107;
    }
    .price {
      font-size: 1.25rem;
      font-weight: bold;
      color: #28a745;
      margin: 0.5rem 0;
    }
    .btn-add-cart {
      width: 100%;
      padding: 0.75rem;
      background: #007bff;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 1rem;
      transition: background 0.2s;
    }
    .btn-add-cart:hover {
      background: #0056b3;
    }
  `]
})
export class ProductListComponent {
  products: Product[] = [
    { id: 1, name: 'Wireless Headphones', price: 99.99, image: '🎧', category: 'Electronics', rating: 5 },
    { id: 2, name: 'Smart Watch', price: 249.99, image: '⌚', category: 'Electronics', rating: 4 },
    { id: 3, name: 'Running Shoes', price: 129.99, image: '👟', category: 'Sports', rating: 4 },
    { id: 4, name: 'Backpack', price: 79.99, image: '🎒', category: 'Accessories', rating: 5 },
    { id: 5, name: 'Sunglasses', price: 149.99, image: '🕶️', category: 'Accessories', rating: 3 },
    { id: 6, name: 'Camera', price: 599.99, image: '📷', category: 'Electronics', rating: 5 },
    { id: 7, name: 'Yoga Mat', price: 39.99, image: '🧘', category: 'Sports', rating: 4 },
    { id: 8, name: 'Coffee Maker', price: 89.99, image: '☕', category: 'Home', rating: 4 }
  ];

  filteredProducts = [...this.products];
  categories = ['Electronics', 'Sports', 'Accessories', 'Home'];

  filterByCategory(event: Event) {
    const category = (event.target as HTMLSelectElement).value;
    this.filteredProducts = category
      ? this.products.filter(p => p.category === category)
      : [...this.products];
  }

  addToCart(product: Product) {
    console.log('Added to cart:', product.name);
    // TODO: Implement cart functionality
  }
}
