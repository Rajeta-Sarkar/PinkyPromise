import { Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { LogPeriodComponent } from './components/log-period/log-period.component';
import { PeriodHistoryComponent } from './components/period-history/period-history.component';
import { PredictionsComponent } from './components/predictions/predictions.component';
import { CycleStatsComponent } from './components/cycle-stats/cycle-stats.component';
import { OvulationTrackerComponent } from './components/ovulation-tracker/ovulation-tracker.component';

export const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'log-period', component: LogPeriodComponent },
  { path: 'history', component: PeriodHistoryComponent },
  { path: 'predictions', component: PredictionsComponent },
  { path: 'stats', component: CycleStatsComponent },
  { path: 'ovulation', component: OvulationTrackerComponent },
  // Handle 404
  { path: '**', redirectTo: '/dashboard' }
];