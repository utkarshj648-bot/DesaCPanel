import { Routes } from '@angular/router';

export const AUTOMATIONS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./components/automations/automations.component').then(m => m.AutomationsComponent)
  }
];

