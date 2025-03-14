import { Component } from '@angular/core';
import { PageTitleComponent } from '../../shared/ui/common/page-title/page-title.component';
import { RouterOutlet } from '@angular/router';
import { LoaderComponent } from '../../shared/ui/common/loader/loader.component';
import { CommonModule } from '@angular/common';
import {
  HeaderItems,
  OpenType,
} from '../../core/models/shared/page-title.model';
import { FilterTableComponent } from '../../shared/ui/common/filter-table/filter-table.component';
import { EvalType } from '../../core/enums/shared/filter-table.enum';
import { UserService } from '../../core/services/app-services/user.service';
import { SavedUserModel } from '../../core/models/user-management/user.model';
import { AuthenticationService } from '../../core/services/authentication/authentication.service';

@Component({
  selector: 'app-users',
  imports: [
    CommonModule,
    PageTitleComponent,
    LoaderComponent,
    FilterTableComponent,
  ],
  templateUrl: './users.component.html',
  styleUrl: './users.component.scss',
})
export class UsersComponent {
  loggedUser: SavedUserModel = {} as SavedUserModel;
  currentPage: number = 1;
  isLoading: boolean = false;

  //!--> Page tiele data structure...................................................|
  headerItems: HeaderItems = {
    title: 'System Users',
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

  //!--> Pagination table..........................................................|
  filterTable = {
    //For filters.......
    //!->>
    filters: {
      show: true,
      buttonCol:
        'col-xl-6 col-lg-12 col-md-12 col-sm-12 d-flex align-items-end justify-content-end',
      options: [],
    },

    // For table.......
    tableItems: {
      tHeads: [
        {
          name: 'User Name',
          filter: false,
        },
        {
          name: 'Role',
          filter: false,
        },
        {
          name: 'Created Date',
          filter: false,
        },
        {
          name: 'Status',
          filter: false,
        },
      ],

      tDescriptions: null,

      tContents: [
        {
          type: EvalType.TEXT,
          value: ['name'],
        },
        {
          type: EvalType.TEXT,
          value: ['userType'],
        },
        {
          type: EvalType.DATE,
          value: ['createdAt'],
        },

        {
          type: EvalType.BOOLEAN,
          value: ['status'],
          true: 'Active',
          false: 'Inactive',
        },
      ],

      actions: {
        show: true,
        target: 'user',
        options: {
          detail: {
            status: true,
          },
          edit: {
            status: true,
          },
          delete: {
            status: false,
          },
          disable: {
            status: true,
          },
        },
      },
    },

    // For paginations.....
    paginationItems: {
      currentPage: 1,
      dataCount: 0,
      pageCount: 0,
      dataLength: 0,
    },
  };

  constructor(
    private userService: UserService,
    private authService: AuthenticationService
  ) {}

  ngOnInit() {
    this.loggedUser = this.authService.loggedUser;
    this.getUsers(this.loggedUser.userType);
  }

  //!--> Get users list........................................................................|
  getUsers(userType: string) {
    this.isLoading = true;
    this.userService.getAllUsersbyType(userType).subscribe({
      next: (res) => {
        this.filterTable.tableItems.tDescriptions = res;
        this.isLoading = false;
      },
      error: (err) => {
        console.log(err);
        this.isLoading = false;
      },
    });
  }
}
