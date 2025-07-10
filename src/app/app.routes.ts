import { Routes } from '@angular/router';
import { AccountComponent } from './account/account.component';
import { LoginComponent } from './account/login/login.component';
import { PagesComponent } from './pages/pages.component';
import { authGuard } from './core/guards/auth.guard';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { LockScreenComponent } from './account/lock-screen/lock-screen.component';
import { UsersComponent } from './pages/users/users.component';
import { UserViewComponent } from './pages/users/user-view/user-view.component';
import { StaffViewComponent } from './pages/users/staff-view/staff-view.component';
import { CustomerViewComponent } from './pages/users/customer-view/customer-view.component';
import { RouteGuard } from './core/guards/route.guard';
import { UserAccess } from './core/enums/app-enums/user.enum';
import { ServicesComponent } from './pages/services/services.component';
import { AppointmentsComponent } from './pages/appointments/appointments.component';
import { AddBookingComponent } from './pages/appointments/add-booking/add-booking.component';
import { UserRolesComponent } from './pages/user-roles/user-roles.component';
import { BookingSummaryReportComponent } from './pages/reports/booking-summary-report/booking-summary-report.component';
import { PaymentCollectionReportComponent } from './pages/reports/payment-collection-report/payment-collection-report.component';
import { RegisterComponent } from './account/register/register.component';
import { ForgotPasswordComponent } from './account/forgot-password/forgot-password.component';
import { ResetPasswordComponent } from './account/reset-password/reset-password.component';
import { MyProfileComponent } from './pages/my-profile/my-profile.component';
import { AccountSettingsComponent } from './pages/my-profile/account-settings/account-settings.component';
import { ChangePasswordComponent } from './pages/my-profile/change-password/change-password.component';
import { AppointmentViewComponent } from './pages/appointments/appointment-view/appointment-view.component';
import { ViewRoleComponent } from './pages/user-roles/view-role/view-role.component';
import { fPermissions } from './core/enums/system/permissions.enum';
import { InvoicesComponent } from './pages/invoices/invoices.component';
import { InvoiceViewComponent } from './pages/invoices/invoice-view/invoice-view.component';
import { PaymentsComponent } from './pages/payments/payments.component';
import { PaymentViewComponent } from './pages/payments/payment-view/payment-view.component';

export const routes: Routes = [
  {
    path: 'account',
    component: AccountComponent,
    children: [
      { path: 'login', component: LoginComponent },
      { path: 'lock-screen', component: LockScreenComponent },
      { path: 'register', component: RegisterComponent },
      { path: 'forgot-password', component: ForgotPasswordComponent },
      { path: 'reset-password', component: ResetPasswordComponent },
    ],
  },

  {
    path: '',
    component: PagesComponent,
    canActivate: [authGuard],
    children: [
      {
        path: 'home',
        component: DashboardComponent,
        canActivate: [RouteGuard],
        data: {
          permission: [
            UserAccess.ADMIN,
            UserAccess.HAIR_DRESSER,
            UserAccess.CUSTOMER,
          ],
          number: [0],
        },
      },

      {
        path: 'my-profile',
        component: MyProfileComponent,
        canActivate: [RouteGuard],
        data: {
          permission: [
            UserAccess.ADMIN,
            UserAccess.HAIR_DRESSER,
            UserAccess.CUSTOMER,
          ],
          number: [0],
        },
        children: [
          { path: '', component: AccountSettingsComponent },
          { path: 'change-password', component: ChangePasswordComponent },
        ],
      },

      //User Role
      {
        path: 'user-management/roles',
        component: UserRolesComponent,
        canActivate: [RouteGuard],
        data: {
          permission: [UserAccess.ADMIN],
          number: [fPermissions.VIEW_USER_ROLES_LIST],
        },
      },
      {
        path: 'user-management/roles/detail/:id',
        component: ViewRoleComponent,
        canActivate: [RouteGuard],
        data: {
          permission: [UserAccess.ADMIN],
          number: [fPermissions.VIEW_USER_ROLE_DETAILS],
        },
      },

      //Users
      {
        path: 'user-management/users/:userType',
        component: UsersComponent,
        canActivate: [RouteGuard],
        data: {
          permission: [UserAccess.ADMIN],
          number: [0],
        },
      },
      {
        path: 'user-management/users/detail/:id',
        component: UserViewComponent,
        canActivate: [RouteGuard],
        data: {
          permission: [UserAccess.ADMIN],
          number: [fPermissions.VIEW_USER_DETAILS],
        },
      },
      {
        path: 'user-management/staffs/detail/:id',
        component: StaffViewComponent,
        canActivate: [RouteGuard],
        data: {
          permission: [UserAccess.ADMIN],
          number: [fPermissions.VIEW_STAFF_DETAILS],
        },
      },
      {
        path: 'user-management/customers/detail/:id',
        component: CustomerViewComponent,
        canActivate: [RouteGuard],
        data: {
          permission: [UserAccess.ADMIN],
          number: [fPermissions.VIEW_CUSTOMER_DETAILS],
        },
      },

      //Services
      {
        path: 'service-management/services',
        component: ServicesComponent,
        canActivate: [RouteGuard],
        data: {
          permission: [UserAccess.ADMIN],
          number: [fPermissions.VIEW_SERVICE_LIST],
        },
      },

      //Appointments
      {
        path: 'booking-management/appointments',
        component: AppointmentsComponent,
        canActivate: [RouteGuard],
        data: {
          permission: [
            UserAccess.ADMIN,
            UserAccess.HAIR_DRESSER,
            UserAccess.CUSTOMER,
          ],
          number: [fPermissions.VIEW_BOOKING_LIST],
        },
      },

      {
        path: 'booking-management/appointments/add',
        component: AddBookingComponent,
        canActivate: [RouteGuard],
        data: {
          permission: [UserAccess.ADMIN, UserAccess.CUSTOMER],
          number: [fPermissions.ADD_BOOKING],
        },
      },

      {
        path: 'booking-management/appointments/:id',
        component: AppointmentViewComponent,
        canActivate: [RouteGuard],
        data: {
          permission: [UserAccess.ADMIN, UserAccess.CUSTOMER],
          number: [fPermissions.VIEW_BOOKING_DETAILS],
        },
      },

      //Invoices
      {
        path: 'collection-management/invoices',
        component: InvoicesComponent,
        canActivate: [RouteGuard],
        data: {
          permission: [UserAccess.ADMIN, UserAccess.CUSTOMER],
          number: [fPermissions.VIEW_INVOICE_LIST],
        },
      },

      {
        path: 'collection-management/invoice/:id',
        component: InvoiceViewComponent,
        canActivate: [RouteGuard],
        data: {
          permission: [UserAccess.ADMIN, UserAccess.CUSTOMER],
          number: [fPermissions.VIEW_INVOICE_DETAILS],
        },
      },

      //Payment
      {
        path: 'collection-management/payments',
        component: PaymentsComponent,
        canActivate: [RouteGuard],
        data: {
          permission: [UserAccess.ADMIN, UserAccess.CUSTOMER],
          number: [fPermissions.VIEW_PAYMENT_LIST],
        },
      },

      {
        path: 'collection-management/payment/:id',
        component: PaymentViewComponent,
        canActivate: [RouteGuard],
        data: {
          permission: [UserAccess.ADMIN, UserAccess.CUSTOMER],
          number: [fPermissions.VIEW_PAYMENT_DETAILS],
        },
      },

      //Reports
      {
        path: 'reports/booking-summary-report',
        component: BookingSummaryReportComponent,
        canActivate: [RouteGuard],
        data: {
          permission: [UserAccess.ADMIN],
          number: [fPermissions.BOOKING_SUMMARY_REPORT],
        },
      },

      {
        path: 'reports/payment-collection-report',
        component: PaymentCollectionReportComponent,
        canActivate: [RouteGuard],
        data: {
          permission: [UserAccess.ADMIN],
          number: [fPermissions.PAYMENT_COLLECTION_REPORT],
        },
      },
    ],
  },

  {
    path: '',
    redirectTo: '/account/login',
    pathMatch: 'full',
  },
];
