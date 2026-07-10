import { Component, OnInit, signal, inject } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { PeriodTrackerService } from '../../services/period-tracker.service';

@Component({
  selector: 'app-ovulation-tracker',
  standalone: true,
  imports: [CommonModule, DatePipe],
  templateUrl: './ovulation-tracker.component.html',
  styleUrls: ['./ovulation-tracker.component.css']
})
export class OvulationTrackerComponent implements OnInit {
  private periodService = inject(PeriodTrackerService);
  
  userId: number = 1;
  ovulationData = signal<any>(null);
  loading = signal<boolean>(true);
  error = signal<string>('');

  Math = Math; // Expose Math to template

  ngOnInit(): void {
    this.loadOvulationData();
  }

  loadOvulationData(): void {
    this.loading.set(true);
    this.error.set('');
    
    this.periodService.getOvulationData(this.userId).subscribe({
      next: (data) => {
        this.ovulationData.set(data);
        this.loading.set(false);
      },
      error: (error) => {
        this.error.set(error.error?.message || 'Failed to load ovulation data');
        this.loading.set(false);
      }
    });
  }

  getCycleDay(): number {
    const data = this.ovulationData();
    if (!data) return 0;
    const today = new Date();
    const start = new Date(data.cycleStart);
    const diff = Math.floor((today.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    return diff + 1;
  }

  isInFertileWindow(): boolean {
    const data = this.ovulationData();
    if (!data) return false;
    const today = new Date();
    const start = new Date(data.fertileWindowStart);
    const end = new Date(data.fertileWindowEnd);
    return today >= start && today <= end;
  }

  isOvulationDay(): boolean {
    const data = this.ovulationData();
    if (!data) return false;
    const today = new Date();
    const ovDay = new Date(data.ovulationDay);
    return today.toDateString() === ovDay.toDateString();
  }
}