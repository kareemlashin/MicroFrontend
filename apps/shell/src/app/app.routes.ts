import { Routes } from '@angular/router';
import { loadRemoteModule } from '@angular-architects/native-federation';
import { RemoteErrorComponent } from './components/remote-error.component';

export const appRoutes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  {
    path: 'auth',
    loadChildren: () =>
      loadRemoteModule('mfe-auth', './routes')
        .then(m => m.AUTH_ROUTES)
        .catch(() => [
          {
            path: '',
            component: RemoteErrorComponent,
            data: { moduleName: 'mfe-auth' },
          },
        ])
  },
  {
    path: 'dashboard',
    loadChildren: () =>
      loadRemoteModule('mfe-dashboard', './routes')
        .then(m => m.DASHBOARD_ROUTES)
        .catch(() => [
          {
            path: '',
            component: RemoteErrorComponent,
            data: { moduleName: 'mfe-dashboard' },
          },
        ])
  },
  {
    path: 'products',
    loadChildren: () =>
      loadRemoteModule('mfe-products', './routes')
        .then(m => m.PRODUCTS_ROUTES)
        .catch(() => [
          {
            path: '',
            component: RemoteErrorComponent,
            data: { moduleName: 'mfe-products' },
          },
        ])
  },
  {
    path: '**',
    redirectTo: 'dashboard'
  }
];
