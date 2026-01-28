import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-analytics',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="analytics">
      <h1>Analytics</h1>

      <div class="charts-grid">
        <div class="chart-card">
          <h3>Traffic Overview</h3>
          <div class="chart-placeholder">
            <div class="bar-chart">
              @for (bar of trafficData; track bar.label) {
                <div class="bar-item">
                  <div class="bar" [style.height.%]="bar.value"></div>
                  <span>{{ bar.label }}</span>
                </div>
              }
            </div>
          </div>
        </div>

        <div class="chart-card">
          <h3>Conversion Rate</h3>
          <div class="conversion-display">
            <div class="conversion-circle">
              <span class="percentage">68%</span>
            </div>
            <p>Goal: 75%</p>
          </div>
        </div>
      </div>

      <div class="metrics-table">
        <h2>Key Metrics</h2>
        <table>
          <thead>
            <tr>
              <th>Metric</th>
              <th>Current</th>
              <th>Previous</th>
              <th>Change</th>
            </tr>
          </thead>
          <tbody>
            @for (metric of metrics; track metric.name) {
              <tr>
                <td>{{ metric.name }}</td>
                <td>{{ metric.current }}</td>
                <td>{{ metric.previous }}</td>
                <td [class]="metric.change > 0 ? 'positive' : 'negative'">
                  {{ metric.change > 0 ? '+' : '' }}{{ metric.change }}%
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    </div>
  `,
  styles: [`
    .analytics {
      padding: 2rem;
    }
    h1 {
      margin-bottom: 2rem;
      color: #333;
    }
    .charts-grid {
      display: grid;
      grid-template-columns: 2fr 1fr;
      gap: 1.5rem;
      margin-bottom: 2rem;
    }
    .chart-card {
      background: white;
      padding: 1.5rem;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }
    .chart-card h3 {
      margin-bottom: 1rem;
      color: #333;
    }
    .bar-chart {
      display: flex;
      align-items: flex-end;
      justify-content: space-around;
      height: 200px;
      padding: 1rem 0;
    }
    .bar-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      width: 40px;
    }
    .bar {
      width: 30px;
      background: linear-gradient(to top, #007bff, #00d4ff);
      border-radius: 4px 4px 0 0;
      margin-bottom: 0.5rem;
      min-height: 10px;
    }
    .bar-item span {
      font-size: 0.75rem;
      color: #666;
    }
    .conversion-display {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 2rem;
    }
    .conversion-circle {
      width: 120px;
      height: 120px;
      border-radius: 50%;
      background: conic-gradient(#28a745 0% 68%, #e9ecef 68% 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 1rem;
    }
    .percentage {
      background: white;
      width: 90px;
      height: 90px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.5rem;
      font-weight: bold;
      color: #333;
    }
    .conversion-display p {
      color: #666;
    }
    .metrics-table {
      background: white;
      padding: 1.5rem;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }
    .metrics-table h2 {
      margin-bottom: 1rem;
      color: #333;
    }
    table {
      width: 100%;
      border-collapse: collapse;
    }
    th, td {
      padding: 1rem;
      text-align: left;
      border-bottom: 1px solid #eee;
    }
    th {
      color: #666;
      font-weight: 600;
    }
    .positive {
      color: #28a745;
    }
    .negative {
      color: #dc3545;
    }
  `]
})
export class AnalyticsComponent {
  trafficData = [
    { label: 'Mon', value: 60 },
    { label: 'Tue', value: 80 },
    { label: 'Wed', value: 45 },
    { label: 'Thu', value: 90 },
    { label: 'Fri', value: 75 },
    { label: 'Sat', value: 55 },
    { label: 'Sun', value: 40 }
  ];

  metrics = [
    { name: 'Page Views', current: '45,678', previous: '42,123', change: 8.4 },
    { name: 'Unique Visitors', current: '12,345', previous: '11,890', change: 3.8 },
    { name: 'Bounce Rate', current: '32%', previous: '35%', change: -8.6 },
    { name: 'Avg. Session', current: '4m 32s', previous: '3m 58s', change: 14.3 }
  ];
}
