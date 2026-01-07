import { Routes } from '@angular/router';

export const TEMPLATES_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./components/templates/templates.component').then(m => m.TemplatesComponent)
  }
];

