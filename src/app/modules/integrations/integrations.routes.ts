import { Routes } from '@angular/router';

export const INTEGRATIONS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./components/integrations/integrations.component').then(m => m.IntegrationsComponent)
  }
];

