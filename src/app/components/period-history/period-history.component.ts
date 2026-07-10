import { Component, OnInit, signal, inject } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PeriodTrackerService } from '../../services/period-tracker.service';
import { PeriodLog } from '../../models/period.model';

@Component({
  selector: 'app-period-history',
  standalone: true,
  imports: [CommonModule, DatePipe, RouterLink],
  templateUrl: './period-history.component.html',
  styles: [`
    .history-container {
      padding: 20px 0;
    }

    h2 {
      color: #e91e63;
      margin-bottom: 30px;
      font-weight: 600;
    }

    .history-list {
      display: flex;
      flex-direction: column;
      gap: 15px;
    }

    .history-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 15px 20px;
      cursor: pointer;
      transition: all 0.3s ease;
      border-left: 4px solid #e91e63;
      background: white;
      border-radius: 12px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.08);
    }

    .history-item:hover {
      transform: translateX(5px);
      box-shadow: 0 4px 15px rgba(0,0,0,0.15);
    }

    .history-header {
      display: flex;
      align-items: center;
      gap: 20px;
      flex: 1;
      flex-wrap: wrap;
    }

    .history-date {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .date-label {
      color: #666;
      font-size: 14px;
    }

    .date-value {
      font-weight: 600;
      color: #333;
    }

    .history-meta {
      display: flex;
      align-items: center;
      gap: 15px;
      flex-wrap: wrap;
    }

    .intensity-badge {
      padding: 4px 12px;
      border-radius: 12px;
      font-size: 12px;
      font-weight: 500;
    }

    .intensity-badge.light {
      background: #e3f2fd;
      color: #1976d2;
    }

    .intensity-badge.medium {
      background: #fce4ec;
      color: #c2185b;
    }

    .intensity-badge.heavy {
      background: #f44336;
      color: white;
    }

    .duration {
      color: #666;
      font-size: 13px;
    }

    .history-actions {
      display: flex;
      gap: 10px;
    }

    .btn-small {
      padding: 6px 15px;
      border: none;
      border-radius: 15px;
      font-size: 12px;
      cursor: pointer;
      transition: all 0.3s ease;
      font-weight: 500;
    }

    .btn-small {
      background: #e0e0e0;
      color: #333;
    }

    .btn-small:hover {
      background: #bdbdbd;
      transform: scale(1.05);
    }

    .btn-danger {
      background: #f44336;
      color: white;
    }

    .btn-danger:hover {
      background: #d32f2f;
    }

    .empty-state {
      text-align: center;
      padding: 60px 20px;
      background: white;
      border-radius: 12px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    }

    .empty-icon {
      font-size: 64px;
      margin-bottom: 20px;
    }

    .empty-state p {
      color: #666;
      font-size: 18px;
      margin-bottom: 20px;
    }

    .btn-primary {
      padding: 12px 30px;
      border: none;
      border-radius: 25px;
      font-size: 16px;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.3s ease;
      background: linear-gradient(135deg, #e91e63, #c2185b);
      color: white;
      box-shadow: 0 2px 10px rgba(233, 30, 99, 0.3);
    }

    .btn-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 20px rgba(233, 30, 99, 0.4);
    }

    .modal-overlay {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0,0,0,0.5);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1000;
      animation: fadeIn 0.3s ease;
    }

    .modal-content {
      background: white;
      border-radius: 12px;
      max-width: 500px;
      width: 90%;
      box-shadow: 0 4px 20px rgba(0,0,0,0.2);
      animation: slideUp 0.3s ease;
    }

    .modal-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 20px 25px;
      border-bottom: 1px solid #f5f5f5;
    }

    .modal-header h3 {
      color: #e91e63;
      margin: 0;
      font-weight: 600;
    }

    .modal-close {
      background: none;
      border: none;
      font-size: 24px;
      cursor: pointer;
      color: #999;
      transition: color 0.3s ease;
    }

    .modal-close:hover {
      color: #333;
    }

    .modal-body {
      padding: 20px 25px;
    }

    .detail-row {
      display: flex;
      justify-content: space-between;
      padding: 12px 0;
      border-bottom: 1px solid #f5f5f5;
      gap: 15px;
    }

    .detail-row:last-child {
      border-bottom: none;
    }

    .detail-label {
      font-weight: 500;
      color: #666;
      min-width: 120px;
    }

    .detail-value {
      color: #333;
      text-align: right;
      flex: 1;
    }

    .notes-row {
      flex-direction: column;
      align-items: flex-start;
      gap: 8px;
    }

    .notes-row .detail-value {
      text-align: left;
      background: #f5f5f5;
      padding: 10px;
      border-radius: 6px;
      width: 100%;
    }

    .symptoms-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 5px;
      justify-content: flex-end;
    }

    .symptom-tag {
      background: #fce4ec;
      color: #c2185b;
      padding: 2px 10px;
      border-radius: 12px;
      font-size: 12px;
      font-weight: 500;
    }

    .modal-footer {
      padding: 15px 25px;
      border-top: 1px solid #f5f5f5;
      text-align: right;
    }

    .loading-spinner {
      text-align: center;
      padding: 40px;
      color: #999;
    }

    .spinner {
      width: 40px;
      height: 40px;
      margin: 0 auto 15px;
      border: 4px solid #f3f3f3;
      border-top: 4px solid #e91e63;
      border-radius: 50%;
      animation: spin 1s linear infinite;
    }

    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    @keyframes slideUp {
      from { 
        transform: translateY(30px);
        opacity: 0;
      }
      to {
        transform: translateY(0);
        opacity: 1;
      }
    }

    @media (max-width: 768px) {
      .history-item {
        flex-direction: column;
        align-items: stretch;
        gap: 10px;
      }
      
      .history-header {
        flex-direction: column;
        align-items: flex-start;
        gap: 8px;
      }
      
      .history-actions {
        justify-content: flex-end;
      }
      
      .history-meta {
        width: 100%;
      }
      
      .detail-row {
        flex-direction: column;
        align-items: flex-start;
        gap: 5px;
      }
      
      .detail-value {
        text-align: left;
        width: 100%;
      }
      
      .symptoms-tags {
        justify-content: flex-start;
      }
      
      .modal-content {
        width: 95%;
        margin: 10px;
      }
    }
  `]
})
export class PeriodHistoryComponent implements OnInit {
  private periodService = inject(PeriodTrackerService);
  
  userId: number = 1;
  periodHistory = signal<PeriodLog[]>([]);
  loading = signal<boolean>(true);
  selectedLog = signal<PeriodLog | null>(null);

  ngOnInit(): void {
    this.loadHistory();
  }

  loadHistory(): void {
    this.loading.set(true);
    this.periodService.getPeriodHistory(this.userId).subscribe({
      next: (data: PeriodLog[]) => {
        const sorted = data.sort((a, b) => {
          return new Date(b.startDate).getTime() - new Date(a.startDate).getTime();
        });
        this.periodHistory.set(sorted);
        this.loading.set(false);
      },
      error: (error: any) => {
        console.error('Error loading history:', error);
        this.loading.set(false);
      }
    });
  }

  deleteLog(logId: number | undefined): void {
    if (!logId) return;
    if (confirm('Are you sure you want to delete this log?')) {
      this.periodService.deletePeriodLog(logId).subscribe({
        next: () => {
          this.loadHistory();
        },
        error: (error: any) => {
          console.error('Error deleting log:', error);
          alert('Failed to delete the log. Please try again.');
        }
      });
    }
  }

  viewDetails(log: PeriodLog): void {
    this.selectedLog.set(log);
  }

  closeDetails(): void {
    this.selectedLog.set(null);
  }

  getFlowIntensityLabel(intensity: string | undefined): string {
    if (!intensity) return 'Not specified';
    const labels: {[key: string]: string} = {
      'light': 'Light',
      'medium': 'Medium',
      'heavy': 'Heavy'
    };
    return labels[intensity] || intensity;
  }
}