import { Routes } from '@angular/router';
import { authGuard, guestGuard } from './auth/auth.guard';

export const routes: Routes = [
  {
    path: 'login',
    canActivate: [guestGuard],
    title: 'Sign in · Guest Flight Details',
    loadComponent: () => import('./login/login').then((m) => m.Login),
  },
  {
    path: 'flight',
    canActivate: [authGuard],
    title: 'Flight details · Guest Flight Details',
    loadComponent: () => import('./flight/flight-form').then((m) => m.FlightForm),
  },
  { path: '', pathMatch: 'full', redirectTo: 'flight' },
  { path: '**', redirectTo: 'flight' },
];
