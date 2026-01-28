import { Component, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-remote-error',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="error-container">
      <div class="error-card">
        <span class="error-icon">⚠️</span>
        <h2>Module Not Available</h2>
        <p>The <strong>{{ displayName }}</strong> module could not be loaded.</p>
        <p class="hint">Make sure all micro frontends are running:</p>
        <code>pnpm start</code>
        <a routerLink="/" class="btn-home">Go Home</a>
      </div>
    </div>
  `,
  styles: [`
    .error-container {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 60vh;
      padding: 2rem;
    }
    .error-card {
      text-align: center;
      background: white;
      padding: 3rem;
      border-radius: 12px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
      max-width: 400px;
    }
    .error-icon {
      font-size: 4rem;
    }
    h2 {
      margin: 1rem 0;
      color: #333;
    }
    p {
      color: #666;
      margin: 0.5rem 0;
    }
    .hint {
      margin-top: 1.5rem;
      font-size: 0.9rem;
    }
    code {
      display: block;
      background: #f5f5f5;
      padding: 0.75rem;
      border-radius: 4px;
      margin: 1rem 0;
      font-family: monospace;
    }
    .btn-home {
      display: inline-block;
      margin-top: 1rem;
      padding: 0.75rem 1.5rem;
      background: #007bff;
      color: white;
      text-decoration: none;
      border-radius: 6px;
    }
    .btn-home:hover {
      background: #0056b3;
      text-decoration: none;
    }
  `]
})
export class RemoteErrorComponent {
  private route = inject(ActivatedRoute);

  @Input() moduleName = 'Remote';

  get displayName() {
    return (this.route.snapshot.data?.['moduleName'] as string | undefined) ?? this.moduleName;
  }
}
