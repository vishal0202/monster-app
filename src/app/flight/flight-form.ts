import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';

// Placeholder until the flight details form is built.
@Component({
  selector: 'app-flight-form',
  imports: [MatCardModule],
  template: `
    <mat-card appearance="outlined">
      <mat-card-content>You're signed in. The flight details form goes here.</mat-card-content>
    </mat-card>
  `,
})
export class FlightForm {}
