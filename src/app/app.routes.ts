import { Routes } from '@angular/router';
import { AccountComponent } from './account/account.component';
import { LoginComponent } from './account/login/login.component';
import { PagesComponent } from './pages/pages.component';
import { authGuard } from './core/guards/auth.guard';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { LockScreenComponent } from './account/lock-screen/lock-screen.component';
import { UsersComponent } from './pages/users/users.component';
import { UserViewComponent } from './pages/users/user-view/user-view.component';

export const routes: Routes = [
  {
    path: 'account',
    component: AccountComponent,
    children: [
      { path: 'login', component: LoginComponent },
      { path: 'lock-screen', component: LockScreenComponent },
    ],
  },

  {
    path: '',
    component: PagesComponent,
    canActivate: [authGuard],
    children: [
      { path: 'home', component: DashboardComponent },

      { path: 'user-management/users', component: UsersComponent },
      {
        path: 'user-management/users/detail/:id',
        component: UserViewComponent,
      },
    ],
  },

  {
    path: '',
    redirectTo: '/account/login',
    pathMatch: 'full',
  },
];
