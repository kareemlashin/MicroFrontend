import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'ui-loading',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="loading-container" [class]="'loading-' + size">
      <div class="spinner"></div>
      @if (text) {
        <p class="loading-text">{{ text }}</p>
      }
    </div>
  `,
  styles: [`
    .loading-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 1rem;
    }

    .spinner {
      border-radius: 50%;
      border: 3px solid #e9ecef;
      border-top-color: #007bff;
      animation: spin 0.8s linear infinite;
    }

    .loading-sm .spinner {
      width: 24px;
      height: 24px;
    }

    .loading-md .spinner {
      width: 40px;
      height: 40px;
    }

    .loading-lg .spinner {
      width: 64px;
      height: 64px;
      border-width: 4px;
    }

    .loading-text {
      margin: 0;
      color: #666;
      font-size: 0.875rem;
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }
  `]
})
export class LoadingComponent {
  @Input() size: 'sm' | 'md' | 'lg' = 'md';
  @Input() text?: string;
}
