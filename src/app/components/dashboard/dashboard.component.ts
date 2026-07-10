import { Component, OnInit, signal, inject } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PeriodTrackerService } from '../../services/period-tracker.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, DatePipe],
  templateUrl: './dashboard.component.html',
  styles: [`
    .dashboard-container {
      padding: 20px 0;
    }

    h2 {
      color: #e91e63;
      margin-bottom: 30px;
    }

    .dashboard-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 20px;
      margin: 20px 0;
    }

    .card {
      background: white;
      border-radius: 12px;
      padding: 20px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
      transition: transform 0.3s ease;
    }

    .card:hover {
      transform: translateY(-5px);
      box-shadow: 0 4px 20px rgba(0,0,0,0.15);
    }

    .card h3 {
      color: #e91e63;
      margin-bottom: 15px;
      font-size: 1.1rem;
    }

    .date-display {
      text-align: center;
      padding: 10px 0;
    }

    .days-count {
      font-size: 48px;
      font-weight: bold;
      color: #e91e63;
      line-height: 1;
    }

    .days-label {
      color: #666;
      font-size: 14px;
      margin: 5px 0;
    }

    .full-date {
      margin-top: 10px;
      color: #333;
      font-size: 16px;
      font-weight: 500;
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 15px;
      margin-top: 10px;
    }

    .stat-item {
      text-align: center;
    }

    .stat-value {
      font-size: 28px;
      font-weight: bold;
      color: #e91e63;
      display: block;
    }

    .stat-label {
      font-size: 12px;
      color: #666;
      margin-top: 5px;
    }

    .quick-actions {
      display: flex;
      gap: 15px;
      margin-top: 30px;
      flex-wrap: wrap;
      justify-content: center;
    }

    .btn-primary, .btn-secondary {
      padding: 12px 30px;
      border: none;
      border-radius: 25px;
      font-size: 16px;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .btn-primary {
      background: linear-gradient(135deg, #e91e63, #c2185b);
      color: white;
      box-shadow: 0 2px 10px rgba(233, 30, 99, 0.3);
    }

    .btn-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 20px rgba(233, 30, 99, 0.4);
    }

    .btn-secondary {
      background: #f5f5f5;
      color: #333;
      border: 1px solid #ddd;
    }

    .btn-secondary:hover {
      background: #e0e0e0;
      transform: translateY(-2px);
    }

    .loading-spinner {
      text-align: center;
      padding: 40px;
      color: #999;
    }

    .next-period-card {
      border-top: 4px solid #e91e63;
    }

    .next-ovulation-card {
      border-top: 4px solid #9c27b0;
    }

    .cycle-stats-card {
      border-top: 4px solid #2196f3;
    }

    @media (max-width: 768px) {
      .dashboard-grid {
        grid-template-columns: 1fr;
      }
      
      .stats-grid {
        grid-template-columns: 1fr 1fr;
      }
    }
  `]
})
export class DashboardComponent implements OnInit {
  private periodService = inject(PeriodTrackerService);
  
  userId: number = 1;
  nextPeriod = signal<any>(null);
  nextOvulation = signal<any>(null);
  cycleStats = signal<any>(null);
  loading = signal<boolean>(true);

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    this.loading.set(true);
    
    this.periodService.getNextPeriod(this.userId).subscribe({
      next: (data) => {
        console.log('Next Period Data:', data);
        this.nextPeriod.set(data);
      },
      error: (error) => {
        console.error('Error fetching next period:', error);
        this.nextPeriod.set(null);
      }
    });

    this.periodService.getNextOvulation(this.userId).subscribe({
      next: (data) => {
        console.log('Next Ovulation Data:', data);
        this.nextOvulation.set(data);
      },
      error: (error) => {
        console.error('Error fetching ovulation:', error);
        this.nextOvulation.set(null);
      }
    });

    this.periodService.getCycleStats(this.userId).subscribe({
      next: (data) => {
        console.log('Cycle Stats Data:', data);
        this.cycleStats.set(data);
        this.loading.set(false);
      },
      error: (error) => {
        console.error('Error fetching stats:', error);
        this.cycleStats.set(null);
        this.loading.set(false);
      }
    });
  }

  getDaysUntil(dateValue: any): number {
    if (!dateValue) return 0;
    
    try {
      // If it's already a Date object
      if (dateValue instanceof Date) {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const targetDate = new Date(dateValue);
        targetDate.setHours(0, 0, 0, 0);
        const diffTime = targetDate.getTime() - today.getTime();
        return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      }
      
      // If it's a string, try to parse it
      if (typeof dateValue === 'string') {
        // Try parsing with different formats
        let parsedDate = new Date(dateValue);
        
        // If invalid, try parsing as yyyy-MM-dd
        if (isNaN(parsedDate.getTime())) {
          const parts = dateValue.split('-');
          if (parts.length === 3) {
            parsedDate = new Date(parseInt(parts[0]), parseInt(parts[1]) - 1, parseInt(parts[2]));
          }
        }
        
        if (!isNaN(parsedDate.getTime())) {
          const today = new Date();
          today.setHours(0, 0, 0, 0);
          parsedDate.setHours(0, 0, 0, 0);
          const diffTime = parsedDate.getTime() - today.getTime();
          return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        }
      }
      
      // If it's a number (timestamp), create date from it
      if (typeof dateValue === 'number') {
        const parsedDate = new Date(dateValue);
        if (!isNaN(parsedDate.getTime())) {
          const today = new Date();
          today.setHours(0, 0, 0, 0);
          parsedDate.setHours(0, 0, 0, 0);
          const diffTime = parsedDate.getTime() - today.getTime();
          return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        }
      }
      
      return 0;
    } catch (error) {
      console.error('Error calculating days:', error);
      return 0;
    }
  }

  formatDate(dateValue: any): string {
    if (!dateValue) return 'N/A';
    
    try {
      if (dateValue instanceof Date) {
        return dateValue.toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        });
      }
      
      if (typeof dateValue === 'string') {
        let parsedDate = new Date(dateValue);
        if (isNaN(parsedDate.getTime())) {
          const parts = dateValue.split('-');
          if (parts.length === 3) {
            parsedDate = new Date(parseInt(parts[0]), parseInt(parts[1]) - 1, parseInt(parts[2]));
          }
        }
        if (!isNaN(parsedDate.getTime())) {
          return parsedDate.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
          });
        }
      }
      
      return String(dateValue);
    } catch (error) {
      return 'N/A';
    }
  }
}