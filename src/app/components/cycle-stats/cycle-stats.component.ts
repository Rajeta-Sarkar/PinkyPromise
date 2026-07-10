import { Component, OnInit, signal, inject } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { PeriodTrackerService } from '../../services/period-tracker.service';

@Component({
  selector: 'app-cycle-stats',
  standalone: true,
  imports: [CommonModule, DatePipe],
  templateUrl: './cycle-stats.component.html',
  styleUrls: ['./cycle-stats.component.css']
})
export class CycleStatsComponent implements OnInit {
  private periodService = inject(PeriodTrackerService);
  
  userId: number = 1;
  stats = signal<any>(null);
  loading = signal<boolean>(true);
  
  ngOnInit(): void {
    this.loadStats();
  }

  loadStats(): void {
    this.loading.set(true);
    this.periodService.getCycleStats(this.userId).subscribe({
      next: (data) => {
        this.stats.set(data);
        this.loading.set(false);
      },
      error: (error) => {
        console.error('Error loading stats:', error);
        this.loading.set(false);
      }
    });
  }

  calculateStats(): any[] {
    const currentStats = this.stats();
    if (!currentStats) return [];
    return [
      { label: 'Average Cycle Length', value: currentStats.averageCycleLength, unit: 'days' },
      { label: 'Average Period Length', value: currentStats.averagePeriodLength, unit: 'days' },
      { label: 'Shortest Cycle', value: currentStats.shortestCycle, unit: 'days' },
      { label: 'Longest Cycle', value: currentStats.longestCycle, unit: 'days' },
      { label: 'Total Cycles Tracked', value: currentStats.cycleCount, unit: '' }
    ];
  }
}