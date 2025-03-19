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
        link: '/user-management/users',
        parentId: 20,
      },
    ],
  },
];
