import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="dashboard-home">
      <h1>Dashboard</h1>
      <div class="stats-grid">
        <div class="stat-card">
          <h3>Total Users</h3>
          <p class="stat-value">1,234</p>
          <span class="stat-change positive">+12%</span>
        </div>
        <div class="stat-card">
          <h3>Revenue</h3>
          <p class="stat-value">$45,678</p>
          <span class="stat-change positive">+8%</span>
        </div>
        <div class="stat-card">
          <h3>Orders</h3>
          <p class="stat-value">567</p>
          <span class="stat-change negative">-3%</span>
        </div>
        <div class="stat-card">
          <h3>Active Sessions</h3>
          <p class="stat-value">89</p>
          <span class="stat-change positive">+25%</span>
        </div>
      </div>

      <div class="recent-activity">
        <h2>Recent Activity</h2>
        <ul>
          @for (activity of activities; track activity.id) {
            <li class="activity-item">
              <span class="activity-icon">{{ activity.icon }}</span>
              <div class="activity-details">
                <p>{{ activity.message }}</p>
                <small>{{ activity.time }}</small>
              </div>
            </li>
          }
        </ul>
      </div>
    </div>
  `,
  styles: [`
    .dashboard-home {
      padding: 2rem;
    }
    h1 {
      margin-bottom: 2rem;
      color: #333;
    }
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 1.5rem;
      margin-bottom: 2rem;
    }
    .stat-card {
      background: white;
      padding: 1.5rem;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }
    .stat-card h3 {
      color: #666;
      font-size: 0.9rem;
      margin-bottom: 0.5rem;
    }
    .stat-value {
      font-size: 2rem;
      font-weight: bold;
      color: #333;
      margin: 0;
    }
    .stat-change {
      font-size: 0.85rem;
      font-weight: 500;
    }
    .stat-change.positive {
      color: #28a745;
    }
    .stat-change.negative {
      color: #dc3545;
    }
    .recent-activity {
      background: white;
      padding: 1.5rem;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }
    .recent-activity h2 {
      margin-bottom: 1rem;
      color: #333;
    }
    .recent-activity ul {
      list-style: none;
      padding: 0;
      margin: 0;
    }
    .activity-item {
      display: flex;
      align-items: center;
      padding: 1rem 0;
      border-bottom: 1px solid #eee;
    }
    .activity-item:last-child {
      border-bottom: none;
    }
    .activity-icon {
      font-size: 1.5rem;
      margin-right: 1rem;
    }
    .activity-details p {
      margin: 0;
      color: #333;
    }
    .activity-details small {
      color: #999;
    }
  `]
})
export class HomeComponent {
  activities = [
    { id: 1, icon: '👤', message: 'New user registered', time: '5 minutes ago' },
    { id: 2, icon: '🛒', message: 'Order #1234 completed', time: '15 minutes ago' },
    { id: 3, icon: '💳', message: 'Payment received - $299', time: '1 hour ago' },
    { id: 4, icon: '📦', message: 'Product shipped - Order #1233', time: '2 hours ago' },
    { id: 5, icon: '⭐', message: 'New 5-star review received', time: '3 hours ago' }
  ];
}
