import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: 'auth',
    loadChildren: () => import('./modules/auth/auth.routes').then(m => m.AUTH_ROUTES)
  },
  {
    path: '',
    canActivate: [authGuard],
    loadChildren: () => import('./modules/dashboard/dashboard.routes').then(m => m.DASHBOARD_ROUTES)
  },
  {
    path: 'inbox',
    canActivate: [authGuard],
    loadChildren: () => import('./modules/inbox/inbox.routes').then(m => m.INBOX_ROUTES)
  },
  {
    path: 'contacts',
    canActivate: [authGuard],
    loadChildren: () => import('./modules/contacts/contacts.routes').then(m => m.CONTACTS_ROUTES)
  },
  {
    path: 'templates',
    canActivate: [authGuard],
    loadChildren: () => import('./modules/templates/templates.routes').then(m => m.TEMPLATES_ROUTES)
  },
  {
    path: 'broadcasts',
    canActivate: [authGuard],
    loadChildren: () => import('./modules/broadcasts/broadcasts.routes').then(m => m.BROADCASTS_ROUTES)
  },
  {
    path: 'automations',
    canActivate: [authGuard],
    loadChildren: () => import('./modules/automations/automations.routes').then(m => m.AUTOMATIONS_ROUTES)
  },
  {
    path: 'analytics',
    canActivate: [authGuard],
    loadChildren: () => import('./modules/analytics/analytics.routes').then(m => m.ANALYTICS_ROUTES)
  },
  {
    path: 'settings',
    canActivate: [authGuard],
    loadChildren: () => import('./modules/settings/settings.routes').then(m => m.SETTINGS_ROUTES)
  },
  {
    path: 'integrations',
    canActivate: [authGuard],
    loadChildren: () => import('./modules/integrations/integrations.routes').then(m => m.INTEGRATIONS_ROUTES)
  },
  {
    path: '**',
    redirectTo: ''
  }
];

