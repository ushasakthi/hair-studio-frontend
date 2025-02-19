import { Routes } from '@angular/router';
import { AccountComponent } from './account/account.component';
import { LoginComponent } from './account/login/login.component';
import { PagesComponent } from './pages/pages.component';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: 'account',
    component: AccountComponent,
    children: [{ path: 'login', component: LoginComponent }],
  },

  { path: 'pages', component: PagesComponent, canActivate: [authGuard] },

  {
    path: '',
    redirectTo: '/account/login',
    pathMatch: 'full',
  },
];
