import { Routes } from '@angular/router';

export const INBOX_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./components/inbox/inbox.component').then(m => m.InboxComponent)
  }
];

