import { MenuItem } from './menu.model';

export const MENU: MenuItem[] = [
  {
    id: 10,
    label: 'Home',
    icon: 'fas fa-user',
    subItems: [
      {
        id: 11,
        label: 'Dashboard',
        link: '/home',
        parentId: 10,
      },
    ],
  },
];
