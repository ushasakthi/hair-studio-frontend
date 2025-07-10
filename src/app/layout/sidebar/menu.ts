import { UserAccess, UserType } from '../../core/enums/app-enums/user.enum';
import { fPermissions } from '../../core/enums/system/permissions.enum';
import { MenuItem } from './menu.model';

export const MENU: MenuItem[] = [
  {
    id: 10,
    label: 'Home',
    icon: 'fas fa-home',
    link: '/home',
    permission: [
      [UserAccess.ADMIN, UserAccess.HAIR_DRESSER, UserAccess.CUSTOMER],
      [0],
    ],
  },
  {
    id: 20,
    label: 'Customers',
    icon: 'fas fa-users',
    link: `/user-management/users/${UserType.CUSTOMER}`,
    permission: [[UserAccess.ADMIN], [fPermissions.VIEW_CUSTOMER_LIST]],
  },

  {
    id: 30,
    label: 'Services',
    icon: 'fas fa-hand-holding-heart',
    link: `/service-management/services`,
    permission: [[UserAccess.ADMIN], [fPermissions.VIEW_CUSTOMER_LIST]],
  },

  {
    id: 40,
    label: 'Appointments',
    icon: 'fas fa-calendar-days',
    link: `/booking-management/appointments`,
    permission: [
      [UserAccess.ADMIN, UserAccess.HAIR_DRESSER, UserAccess.CUSTOMER],
      [fPermissions.VIEW_BOOKING_LIST],
    ],
  },

  {
    id: 50,
    label: 'Staffs',
    icon: 'fas fa-user-tie',
    link: `/user-management/users/${UserType.HAIR_DRESSER}`,
    permission: [[UserAccess.ADMIN], [fPermissions.VIEW_STAFF_LIST]],
  },

  {
    id: 60,
    label: 'Invoices',
    icon: 'fas fa-copy',
    link: `/collection-management/invoices`,
    permission: [
      [UserAccess.ADMIN, UserAccess.CUSTOMER],
      [fPermissions.VIEW_INVOICE_LIST],
    ],
  },

  {
    id: 70,
    label: 'Payments',
    icon: 'fas fa-receipt',
    link: `/collection-management/payments`,
    permission: [
      [UserAccess.ADMIN, UserAccess.CUSTOMER],
      [fPermissions.VIEW_PAYMENT_LIST],
    ],
  },

  {
    id: 80,
    label: 'Reports',
    icon: 'fas fa-chart-line',
    link: `/`,
    subItems: [
      {
        id: 81,
        label: 'Booking Summary',
        link: `/reports/booking-summary-report`,
        permission: [[UserAccess.ADMIN], [fPermissions.BOOKING_SUMMARY_REPORT]],
      },
      {
        id: 82,
        label: 'Payment Collection',
        link: `/reports/payment-collection-report`,
        permission: [
          [UserAccess.ADMIN],
          [fPermissions.PAYMENT_COLLECTION_REPORT],
        ],
      },
    ],
  },

  {
    id: 90,
    label: 'User Management',
    icon: 'fas fa-user',
    link: `/`,
    subItems: [
      {
        id: 91,
        label: 'User Management',
        link: `/user-management/users/${UserType.ADMIN}`,
        permission: [[UserAccess.ADMIN], [fPermissions.VIEW_USERS_LIST]],
      },
      {
        id: 92,
        label: 'User Roles',
        link: `/user-management/roles`,
        permission: [[UserAccess.ADMIN], [fPermissions.VIEW_USER_ROLES_LIST]],
      },
    ],
  },

  {
    id: 100,
    label: 'My Profile',
    icon: 'fas fa-id-badge',
    link: `/my-profile`,
    permission: [
      [UserAccess.ADMIN, UserAccess.HAIR_DRESSER, UserAccess.CUSTOMER],
      [0],
    ],
  },
];
