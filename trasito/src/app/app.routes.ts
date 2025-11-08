import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./home/home').then(m => m.Home)
  },
  {
    path: 'trips',
    loadComponent: () => import('./trips/trips').then(m => m.Trips)
  },
  { path: '**', redirectTo: '' }
];
