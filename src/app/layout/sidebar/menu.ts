import { UserAccess, UserType } from '../../core/enums/app-enums/user.enum';
import { MenuItem } from './menu.model';

export const MENU: MenuItem[] = [
  {
    id: 10,
    label: 'Home',
    icon: 'fas fa-home',
    subItems: [
      {
        id: 11,
        label: 'Dashboard',
        link: '/home',
        parentId: 10,
        permission: [
          UserAccess.ADMIN,
          UserAccess.HAIR_DRESSER,
          UserAccess.CUSTOMER,
        ],
      },
    ],
  },
  {
    id: 40,
    label: 'Customers',
    icon: 'fas fa-users',
    subItems: [
      {
        id: 41,
        label: 'Customers',
        link: `/user-management/users/${UserType.CUSTOMER}`,
        parentId: 40,
        permission: [UserAccess.ADMIN],
      },
    ],
  },

  {
    id: 50,
    label: 'Service Management',
    icon: 'fas fa-hand-holding-heart',
    subItems: [
      {
        id: 51,
        label: 'Service',
        link: `/service-management/services`,
        parentId: 50,
        permission: [UserAccess.ADMIN],
      },
    ],
  },

  {
    id: 30,
    label: 'Staffs',
    icon: 'fas fa-user-tie',
    subItems: [
      {
        id: 31,
        label: 'Staff',
        link: `/user-management/users/${UserType.HAIR_DRESSER}`,
        parentId: 30,
        permission: [UserAccess.ADMIN],
      },
    ],
  },

  {
    id: 20,
    label: 'User Mangement',
    icon: 'fas fa-user',
    subItems: [
      {
        id: 21,
        label: 'User',
        link: `/user-management/users/${UserType.ADMIN}`,
        parentId: 20,
        permission: [UserAccess.ADMIN],
      },
    ],
  },
];
