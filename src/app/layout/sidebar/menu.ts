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
    id: 40,
    label: 'Customers',
    icon: 'fas fa-users',
    link: `/user-management/users/${UserType.CUSTOMER}`,
    permission: [UserAccess.ADMIN],
  },

  {
    id: 50,
    label: 'Service Management',
    icon: 'fas fa-hand-holding-heart',
    link: `/service-management/services`,
    permission: [UserAccess.ADMIN],
  },

  {
    id: 30,
    label: 'Staffs',
    icon: 'fas fa-user-tie',
    link: `/user-management/users/${UserType.HAIR_DRESSER}`,
    permission: [UserAccess.ADMIN],
  },

  {
    id: 20,
    label: 'User Mangement',
    icon: 'fas fa-user',
    link: `/user-management/users/${UserType.ADMIN}`,
    permission: [UserAccess.ADMIN],
  },
];
