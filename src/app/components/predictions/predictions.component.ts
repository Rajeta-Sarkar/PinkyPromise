import { Component, OnInit, signal, inject } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { PeriodTrackerService } from '../../services/period-tracker.service';

@Component({
  selector: 'app-predictions',
  standalone: true,
  imports: [CommonModule, DatePipe],
  templateUrl: './predictions.component.html',
  styles: [`
    .predictions-container {
      padding: 20px 0;
    }

    h2 {
      color: #e91e63;
      margin-bottom: 30px;
    }

    .predictions-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 25px;
    }

    .card {
      background: white;
      border-radius: 12px;
      padding: 25px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    }

    .card-icon {
      font-size: 32px;
      margin-bottom: 10px;
    }

    .card h3 {
      color: #333;
      margin-bottom: 15px;
      font-size: 1.1rem;
    }

    .prediction-card {
      border-top: 4px solid #e91e63;
    }

    .ovulation-card {
      border-top: 4px solid #9c27b0;
    }

    .ovulation-phases-card {
      border-top: 4px solid #2196f3;
      grid-column: 1 / -1;
    }

    .prediction-info {
      text-align: center;
    }

    .prediction-date {
      font-size: 20px;
      font-weight: 500;
      color: #333;
      margin: 10px 0;
    }

    .prediction-days {
      color: #666;
      font-size: 14px;
    }

    .prediction-progress {
      margin-top: 20px;
    }

    .progress-bar {
      width: 100%;
      height: 8px;
      background: #f5f5f5;
      border-radius: 4px;
      overflow: hidden;
    }

    .progress-fill {
      height: 100%;
      background: linear-gradient(90deg, #e91e63, #c2185b);
      border-radius: 4px;
      transition: width 0.5s ease;
    }

    .progress-label {
      display: block;
      font-size: 12px;
      color: #999;
      margin-top: 5px;
    }

    .phases-info {
      display: grid;
      grid-template-columns: 1fr;
      gap: 12px;
    }

    .phase-item {
      display: flex;
      justify-content: space-between;
      padding: 8px 0;
      border-bottom: 1px solid #f5f5f5;
    }

    .phase-label {
      color: #666;
      font-weight: 500;
    }

    .phase-value {
      color: #333;
      font-weight: 500;
    }

    .loading-spinner {
      text-align: center;
      padding: 40px;
      color: #999;
    }

    @media (max-width: 768px) {
      .predictions-grid {
        grid-template-columns: 1fr;
      }
      
      .ovulation-phases-card {
        grid-column: 1;
      }
    }
  `]
})
export class PredictionsComponent implements OnInit {
  private periodService = inject(PeriodTrackerService);
  
  userId: number = 1;
  nextPeriod = signal<any>(null);
  nextOvulation = signal<any>(null);
  ovulationPhases = signal<any>(null);
  loading = signal<boolean>(true);

  Math = Math;

  ngOnInit(): void {
    this.loadPredictions();
  }

  loadPredictions(): void {
    this.loading.set(true);

    this.periodService.getNextPeriod(this.userId).subscribe({
      next: (data) => {
        console.log('Next Period:', data);
        this.nextPeriod.set(data);
      },
      error: (error) => console.error('Error fetching next period:', error)
    });

    this.periodService.getNextOvulation(this.userId).subscribe({
      next: (data) => {
        console.log('Next Ovulation:', data);
        this.nextOvulation.set(data);
      },
      error: (error) => console.error('Error fetching ovulation:', error)
    });

    this.periodService.getOvulationData(this.userId).subscribe({
      next: (data) => {
        console.log('Ovulation Data:', data);
        this.ovulationPhases.set(data);
        this.loading.set(false);
      },
      error: (error) => {
        console.error('Error fetching ovulation phases:', error);
        this.loading.set(false);
      }
    });
  }

  getDaysUntil(dateValue: any): number {
    if (!dateValue) return 0;
    
    try {
      if (dateValue instanceof Date) {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const targetDate = new Date(dateValue);
        targetDate.setHours(0, 0, 0, 0);
        const diffTime = targetDate.getTime() - today.getTime();
        return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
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
          const today = new Date();
          today.setHours(0, 0, 0, 0);
          parsedDate.setHours(0, 0, 0, 0);
          const diffTime = parsedDate.getTime() - today.getTime();
          return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        }
      }
      
      return 0;
    } catch (error) {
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