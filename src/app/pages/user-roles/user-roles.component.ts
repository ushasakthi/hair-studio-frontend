import { Component } from '@angular/core';
import { UserAccess } from '../../core/enums/app-enums/user.enum';
import { Behavior } from '../../core/enums/shared/behavior.enum';
import { EvalType } from '../../core/enums/shared/filter-table.enum';
import { TAction } from '../../core/models/shared/filter-table.model';
import {
  HeaderItems,
  OpenType,
} from '../../core/models/shared/page-title.model';
import { SavedUserModel } from '../../core/models/user-management/user.model';
import { UserService } from '../../core/services/app-services/user.service';
import { AuthenticationService } from '../../core/services/authentication/authentication.service';
import { CommonModule } from '@angular/common';
import { FilterTableComponent } from '../../shared/ui/common/filter-table/filter-table.component';
import { LoaderComponent } from '../../shared/ui/common/loader/loader.component';
import { PageTitleComponent } from '../../shared/ui/common/page-title/page-title.component';
import { Router } from '@angular/router';
import { fPermissions } from '../../core/enums/system/permissions.enum';
import { AccessDirective } from '../../core/directives/access.directive';

@Component({
  selector: 'app-user-roles',
  imports: [
    CommonModule,
    PageTitleComponent,
    LoaderComponent,
    FilterTableComponent,
    AccessDirective,
  ],
  templateUrl: './user-roles.component.html',
  styleUrl: './user-roles.component.scss',
})
export class UserRolesComponent {
  UserAccessEnum = UserAccess;
  PermissionEnum = fPermissions;
  loggedUser: SavedUserModel = {} as SavedUserModel;
  isLoading: boolean = false;

  //!--> Page tiele data structure...................................................|
  headerItems: HeaderItems = {
    title: 'User Roles',
    button: {
      show: false,
      permission: [UserAccess.ADMIN],
      action: OpenType.OPEN_NULL,
      name: 'Create Role',
      target: Behavior.CREATE_MODE,
    },
    breadcrumb: [
      {
        name: 'User management',
        link: '',
        active: false,
      },
      {
        name: 'User Role',
        link: '',
        active: true,
      },
    ],
  };

  // //!--> Pagination table..........................................................|
  filterTable: any = {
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
          name: 'Role Name',
          filter: false,
        },
      ],

      tDescriptions: null,

      tContents: [
        {
          type: EvalType.TEXT,
          value: ['roleName'],
        },
      ],

      actions: {
        show: true,
        target: 'userRole',
        options: {
          detail: {
            status: true,
            permission: [
              [UserAccess.ADMIN],
              [fPermissions.VIEW_USER_ROLE_DETAILS],
            ],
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
    private authService: AuthenticationService,
    private router: Router
  ) {}

  ngOnInit() {
    this.isLoading = true;
    this.loggedUser = this.authService.loggedUser;
    this.getUserRoles();
  }

  //!--> Get user roles list........................................................................|
  getUserRoles() {
    this.isLoading = true;
    this.userService.getUserRoles().subscribe({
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

  //!--> Filter table actions....................................................................|
  async do_TableAction(option: TAction) {
    if (option.action === 'detail') {
      this.router.navigate([`/user-management/roles/detail/${option.id}`]);
    }
  }
}
