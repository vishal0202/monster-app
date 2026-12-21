import { DatePipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Router } from '@angular/router';
import { AuthService } from '../auth/auth.service';
import { FlightInfoPayload } from './flight-info';
import { FlightInfoService } from './flight-info.service';

type Status = 'idle' | 'submitting' | 'success' | 'error';

@Component({
  selector: 'app-flight-form',
  imports: [
    DatePipe,
    ReactiveFormsModule,
    MatButtonModule,
    MatCardModule,
    MatDatepickerModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatProgressSpinnerModule,
  ],
  providers: [provideNativeDateAdapter()],
  templateUrl: './flight-form.html',
  styleUrl: './flight-form.scss',
})
export class FlightForm {
  private readonly flightInfo = inject(FlightInfoService);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly fb = inject(NonNullableFormBuilder);

  protected readonly today = new Date();
  protected readonly form = this.fb.group({
    airline: ['', [Validators.required, Validators.maxLength(100)]],
    flightNumber: [
      '',
      [Validators.required, Validators.pattern(/^[A-Za-z0-9]{2,3}\s?\d{1,4}[A-Za-z]?$/)],
    ],
    arrivalDate: this.fb.control<Date | null>(null, Validators.required),
    arrivalTime: ['', Validators.required],
    numOfGuests: [1, [Validators.required, Validators.min(1), Validators.pattern(/^\d+$/)]],
    comments: ['', Validators.maxLength(500)],
  });

  protected readonly status = signal<Status>('idle');
  protected readonly error = signal('');
  protected readonly submitted = signal<FlightInfoPayload | null>(null);

  protected async submit(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { arrivalDate, ...rest } = this.form.getRawValue();
    this.status.set('submitting');
    this.form.disable();
    try {
      this.submitted.set(await this.flightInfo.submit({ ...rest, arrivalDate: arrivalDate! }));
      this.status.set('success');
    } catch (error) {
      this.error.set((error as Error).message);
      this.status.set('error');
    } finally {
      this.form.enable();
    }
  }

  protected submitAnother(): void {
    this.form.reset();
    this.submitted.set(null);
    this.status.set('idle');
  }

  protected async signOut(): Promise<void> {
    await this.auth.signOut();
    await this.router.navigate(['/login']);
  }
}
