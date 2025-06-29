import { UserAccess, UserType } from '../../core/enums/app-enums/user.enum';
import { MenuItem } from './menu.model';

export const MENU: MenuItem[] = [
  {
    id: 10,
    label: 'Home',
    icon: 'fas fa-home',
    link: '/home',
    permission: [
      UserAccess.ADMIN,
      UserAccess.HAIR_DRESSER,
      UserAccess.CUSTOMER,
    ],
  },
  {
    id: 20,
    label: 'Customers',
    icon: 'fas fa-users',
    link: `/user-management/users/${UserType.CUSTOMER}`,
    permission: [UserAccess.ADMIN],
  },

  {
    id: 30,
    label: 'Services',
    icon: 'fas fa-hand-holding-heart',
    link: `/service-management/services`,
    permission: [UserAccess.ADMIN],
  },

  {
    id: 40,
    label: 'Appointments',
    icon: 'fas fa-calendar-days',
    link: `/booking-management/appointments`,
    permission: [UserAccess.ADMIN],
  },

  {
    id: 50,
    label: 'Staffs',
    icon: 'fas fa-user-tie',
    link: `/user-management/users/${UserType.HAIR_DRESSER}`,
    permission: [UserAccess.ADMIN],
  },

  {
    id: 60,
    label: 'Invoices',
    icon: 'fas fa-copy',
    link: `/`,
    permission: [UserAccess.ADMIN],
  },

  {
    id: 70,
    label: 'Payments',
    icon: 'fas fa-receipt',
    link: `/`,
    permission: [UserAccess.ADMIN],
  },

  {
    id: 80,
    label: 'Reports',
    icon: 'fas fa-chart-line',
    link: `/`,
    permission: [UserAccess.ADMIN],
    subItems: [
      {
        id: 81,
        label: 'Booking Summary',
        link: `/reports/booking-summary-report`,
        permission: [UserAccess.ADMIN],
      },
      {
        id: 82,
        label: 'Payment Collection',
        link: `/reports/payment-collection-report`,
        permission: [UserAccess.ADMIN],
      },
    ],
  },

  {
    id: 90,
    label: 'User Management',
    icon: 'fas fa-user',
    link: `/`,
    permission: [UserAccess.ADMIN],
    subItems: [
      {
        id: 91,
        label: 'User Management',
        link: `/user-management/users/${UserType.ADMIN}`,
        permission: [UserAccess.ADMIN],
      },
      {
        id: 92,
        label: 'User Roles',
        link: `/user-management/roles`,
        permission: [UserAccess.ADMIN],
      },
    ],
  },
];
