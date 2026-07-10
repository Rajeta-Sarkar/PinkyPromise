import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PeriodLog, PeriodRequest, PredictionResponse, OvulationResponse, CycleStats } from '../models/period.model';

@Injectable({
  providedIn: 'root'
})
export class PeriodTrackerService {
  private apiUrl = 'http://localhost:8761/api/v1/tracker';

  constructor(private http: HttpClient) {}

  logPeriod(periodDetails: PeriodRequest): Observable<any> {
    return this.http.post(`${this.apiUrl}/log-period`, periodDetails);
  }

  getNextPeriod(userId: number): Observable<PredictionResponse> {
    return this.http.get<PredictionResponse>(`${this.apiUrl}/next-period/${userId}`);
  }

  getNextOvulation(userId: number): Observable<OvulationResponse> {
    return this.http.get<OvulationResponse>(`${this.apiUrl}/next-ovulation/${userId}`);
  }

  getOvulationData(userId: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/getOvulationPhasesfrom-estimated-start-to-end-date/${userId}`);
  }

  getPeriodHistory(userId: number): Observable<PeriodLog[]> {
    return this.http.get<PeriodLog[]>(`${this.apiUrl}/period-history/${userId}`);
  }

  getCycleStats(userId: number): Observable<CycleStats> {
    return this.http.get<CycleStats>(`${this.apiUrl}/cycle-stats/${userId}`);
  }

  deletePeriodLog(logId: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/delete-log/${logId}`);
  }

  getUsers(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/users`);
  }

  createUser(user: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/user`, user);
  }
}