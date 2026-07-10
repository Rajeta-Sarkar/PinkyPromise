import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { PeriodTrackerService } from '../../services/period-tracker.service';

@Component({
  selector: 'app-log-period',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './log-period.component.html',
  styleUrls: ['./log-period.component.css']
})
export class LogPeriodComponent implements OnInit {
  private fb = inject(FormBuilder);
  private periodService = inject(PeriodTrackerService);
  private router = inject(Router);

  periodForm!: FormGroup;
  userId: number = 1;
  isSubmitting = signal<boolean>(false);
  submitSuccess = signal<boolean>(false);
  submitError = signal<string>('');

  symptoms: string[] = [
    'Cramps', 'Headache', 'Fatigue', 'Bloating',
    'Mood Swings', 'Back Pain', 'Nausea', 'Breast Tenderness'
  ];

  flowIntensities = ['Light', 'Medium', 'Heavy'];

  ngOnInit(): void {
    this.periodForm = this.fb.group({
      startDate: ['', Validators.required],
      endDate: [''],
      flowIntensity: ['medium'],
      symptoms: [[]],
      notes: ['']
    });
  }

  onSubmit(): void {
    if (this.periodForm.valid) {
      this.isSubmitting.set(true);
      this.submitSuccess.set(false);
      this.submitError.set('');

      const periodData = {
        ...this.periodForm.value,
        userId: this.userId
      };

      this.periodService.logPeriod(periodData).subscribe({
        next: (response) => {
          this.isSubmitting.set(false);
          this.submitSuccess.set(true);
          setTimeout(() => {
            this.router.navigate(['/dashboard']);
          }, 2000);
        },
        error: (error) => {
          this.isSubmitting.set(false);
          this.submitError.set('Failed to log period. Please try again.');
          console.error('Error logging period:', error);
        }
      });
    }
  }

  onSymptomsChange(event: any, symptom: string): void {
    const currentSymptoms = this.periodForm.get('symptoms')?.value || [];
    if (event.target.checked) {
      currentSymptoms.push(symptom);
    } else {
      const index = currentSymptoms.indexOf(symptom);
      if (index > -1) {
        currentSymptoms.splice(index, 1);
      }
    }
    this.periodForm.patchValue({ symptoms: currentSymptoms });
  }

  resetForm(): void {
    this.periodForm.reset({
      flowIntensity: 'medium',
      symptoms: [],
      notes: ''
    });
    this.submitSuccess.set(false);
    this.submitError.set('');
  }

  isSymptomChecked(symptom: string): boolean {
    const symptoms = this.periodForm.get('symptoms')?.value || [];
    return symptoms.includes(symptom);
  }
}