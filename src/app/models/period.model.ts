export interface PeriodLog {
  id?: number;
  userId: number;
  startDate: Date;
  endDate?: Date;
  flowIntensity?: 'light' | 'medium' | 'heavy';
  symptoms?: string[];
  notes?: string;
}

export interface PeriodRequest {
  userId: number;
  startDate: Date;
  endDate?: Date;
  flowIntensity?: string;
  symptoms?: string[];
  notes?: string;
}

export interface PredictionResponse {
  userId: number;
  predictedNextDate: Date;
  daysUntil: number;
}

export interface OvulationResponse {
  userId: number;
  predictedOvulationDate: Date;
  daysUntil: number;
}

export interface CycleStats {
  averageCycleLength: number;
  averagePeriodLength: number;
  shortestCycle: number;
  longestCycle: number;
  lastPeriodStart: Date;
  nextPeriodPrediction: Date;
  cycleCount: number;
}

export interface User {
  id?: number;
  name: string;
  email: string;
  dateOfBirth?: Date;
}