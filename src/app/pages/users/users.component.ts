import { Component } from '@angular/core';
import { PageTitleComponent } from '../../shared/ui/common/page-title/page-title.component';
import { RouterOutlet } from '@angular/router';
import { LoaderComponent } from '../../shared/ui/common/loader/loader.component';
import { CommonModule } from '@angular/common';
import {
  HeaderItems,
  OpenType,
} from '../../core/models/shared/page-title.model';

@Component({
  selector: 'app-users',
  imports: [CommonModule, PageTitleComponent, LoaderComponent],
  templateUrl: './users.component.html',
  styleUrl: './users.component.scss',
})
export class UsersComponent {
  currentPage: number = 1;
  isLoading: boolean = false;

  //!--> Page tiele data structure...................................................|
  headerItems: HeaderItems = {
    title: 'SYSTEM USERS',
    button: {
      show: true,
      permission: 0,
      action: OpenType.OPEN_PAGE,
      name: 'Create system user',
      target: '/user-management/users/add',
    },
    breadcrumb: [
      {
        name: 'User management',
        link: '',
        active: false,
      },
      {
        name: 'System Users',
        link: '',
        active: true,
      },
    ],
  };
}
