import { Component } from '@angular/core';
import { PageTitleComponent } from '../../shared/ui/common/page-title/page-title.component';
import { ActivatedRoute, Router } from '@angular/router';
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
import { Behavior } from '../../core/enums/shared/behavior.enum';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { UserFormComponent } from './user-form/user-form.component';
import { TAction } from '../../core/models/shared/filter-table.model';
import { UserAccess, UserType } from '../../core/enums/app-enums/user.enum';
import { sMsg } from '../../core/models/shared/success-response.model';
import { SuccessMessage } from '../../core/models/shared/success-message.service';
import { fPermissions } from '../../core/enums/system/permissions.enum';
import { AccessDirective } from '../../core/directives/access.directive';

@Component({
  selector: 'app-users',
  imports: [
    CommonModule,
    PageTitleComponent,
    LoaderComponent,
    FilterTableComponent,
    AccessDirective,
  ],
  providers: [BsModalService],
  templateUrl: './users.component.html',
  styleUrl: './users.component.scss',
})
export class UsersComponent {
  loggedUser: SavedUserModel = {} as SavedUserModel;
  UserAccessEnum = UserAccess;
  PermissionEnum = fPermissions;

  tablePermission: any = [];

  currentPage: number = 1;
  isLoading: boolean = false;
  userType: string | null = '';
  filter: any = {};

  modalRef?: BsModalRef;

  //!--> Page tiele data structure...................................................|
  headerItems: HeaderItems = {};

  //!--> Pagination table..........................................................|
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
      tHeads: [],

      tDescriptions: null,

      tContents: [],

      actions: {
        show: true,
        target: 'user',
        options: {},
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
    private modalService: BsModalService,
    private router: Router,
    private route: ActivatedRoute,
    private successMessage: SuccessMessage
  ) {}

  ngOnInit() {
    this.isLoading = true;
    this.loggedUser = this.authService.loggedUser;

    this.route.paramMap.subscribe((params) => {
      this.userType = params.get('userType');
      this.updatePermissions();
      this.updateLabels();
      this.getUsers(1, this.userType);
    });
  }

  updatePermissions() {
    if (this.userType == UserType.ADMIN) {
      this.tablePermission = [
        [UserAccess.ADMIN],
        [fPermissions.VIEW_USERS_LIST],
      ];

      this.filterTable.tableItems.actions.options = {
        detail: {
          status: true,
          permission: [[UserAccess.ADMIN], [fPermissions.VIEW_USER_DETAILS]],
        },
        edit: {
          status: true,
          permission: [[UserAccess.ADMIN], [fPermissions.EDIT_USER]],
        },
        delete: {
          status: false,
          permission: [UserAccess.ADMIN],
        },
        disable: {
          status: true,
          permission: [[UserAccess.ADMIN], [fPermissions.ENABLE_DISABLE_USER]],
        },
      };
    } else if (this.userType == UserType.HAIR_DRESSER) {
      this.tablePermission = [
        [UserAccess.ADMIN],
        [fPermissions.VIEW_STAFF_LIST],
      ];

      this.filterTable.tableItems.actions.options = {
        detail: {
          status: true,
          permission: [[UserAccess.ADMIN], [fPermissions.VIEW_STAFF_DETAILS]],
        },
        edit: {
          status: true,
          permission: [[UserAccess.ADMIN], [fPermissions.EDIT_STAFF]],
        },
        delete: {
          status: false,
          permission: [UserAccess.ADMIN],
        },
        disable: {
          status: true,
          permission: [[UserAccess.ADMIN], [fPermissions.ENABLE_DISABLE_STAFF]],
        },
      };
    } else if (this.userType == UserType.CUSTOMER) {
      this.tablePermission = [
        [UserAccess.ADMIN],
        [fPermissions.VIEW_CUSTOMER_LIST],
      ];

      this.filterTable.tableItems.actions.options = {
        detail: {
          status: true,
          permission: [
            [UserAccess.ADMIN],
            [fPermissions.VIEW_CUSTOMER_DETAILS],
          ],
        },
        edit: {
          status: true,
          permission: [[UserAccess.ADMIN], [fPermissions.EDIT_CUSTOMER]],
        },
        delete: {
          status: false,
          permission: [UserAccess.ADMIN],
        },
        disable: {
          status: true,
          permission: [
            [UserAccess.ADMIN],
            [fPermissions.ENABLE_DISABLE_CUSTOMER],
          ],
        },
      };
    }
  }

  updateLabels() {
    this.headerItems = {
      title:
        this.userType == UserType.ADMIN
          ? 'System User Management'
          : this.userType == UserType.HAIR_DRESSER
          ? 'Staff Management'
          : this.userType == UserType.CUSTOMER
          ? 'Customer Management'
          : '',
      button: {
        show: true,
        action: OpenType.OPEN_POPUP,
        permission:
          this.userType == UserType.ADMIN
            ? [[UserAccess.ADMIN], [fPermissions.ADD_USER]]
            : this.userType == UserType.HAIR_DRESSER
            ? [[UserAccess.ADMIN], [fPermissions.ADD_STAFF]]
            : this.userType == UserType.CUSTOMER
            ? [[UserAccess.ADMIN], [fPermissions.ADD_CUSTOMER]]
            : '',
        name:
          this.userType == UserType.ADMIN
            ? 'Create System User'
            : this.userType == UserType.HAIR_DRESSER
            ? 'Create Staff'
            : this.userType == UserType.CUSTOMER
            ? 'Create Customer'
            : '',
        target: Behavior.CREATE_MODE,
      },
      breadcrumb: [
        {
          name: 'User management',
          link: '',
          active: false,
        },
        {
          name:
            this.userType == UserType.ADMIN
              ? 'System User'
              : this.userType == UserType.HAIR_DRESSER
              ? 'Staff'
              : this.userType == UserType.CUSTOMER
              ? 'Customer'
              : '',
          link: `user-management/users/${this.userType}`,
          active: true,
        },
      ],
    };

    // Update table headers based on user type
    this.filterTable.tableItems.tHeads = [
      {
        name: 'Code',
        filter: false,
      },
      {
        name:
          this.userType == UserType.ADMIN
            ? 'User Name'
            : this.userType == UserType.HAIR_DRESSER
            ? 'Staff Name'
            : this.userType == UserType.CUSTOMER
            ? 'Customer Name'
            : '',
        filter: false,
      },
      ...(this.userType === UserType.ADMIN
        ? [
            {
              name: 'Role',
              filter: false,
            },
          ]
        : []),
      {
        name: 'Email',
        filter: false,
      },
      {
        name: 'Mobile',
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
    ];

    // Update table contents based on user type
    this.filterTable.tableItems.tContents = [
      {
        type: EvalType.TEXT,
        value: ['userCode'],
      },
      {
        type: EvalType.TEXT,
        value: ['name'],
      },
      ...(this.userType === UserType.ADMIN
        ? [
            {
              type: EvalType.TEXT,
              value: ['roleId', 'roleName'],
            },
          ]
        : []),

      {
        type: EvalType.TEXT,
        value: ['email'],
      },

      {
        type: EvalType.TEXT,
        value: ['mobile'],
      },
      {
        type: EvalType.DATE,
        value: ['createdAt'],
      },
      {
        type: EvalType.BOOLEAN,
        value: ['status'],
        true: 'Active',
        false: 'Disabled',
      },
    ];
  }

  //!--> Get users list........................................................................|
  getUsers(page: number, userType: string | null) {
    this.isLoading = true;
    this.currentPage = page;

    this.userService
      .getPaginationUsersbyType(page, this.filter, userType || '')
      .subscribe({
        next: (res) => {
          this.filterTable.paginationItems.currentPage = res.currentPage;
          this.filterTable.paginationItems.pageCount = res.pageCount;
          this.filterTable.paginationItems.dataCount = res.dataCount;
          this.filterTable.tableItems.tDescriptions = res.data;
          this.isLoading = false;
        },
        error: (err) => {
          console.log(err);
          this.isLoading = false;
        },
      });
  }

  changePage(page: number) {
    this.filterTable.paginationItems.currentPage = page;
    this.getUsers(page, this.userType);
  }

  actFilter(filter: any) {
    this.filter = filter;
    this.getUsers(this.currentPage, this.userType);
  }

  //!--> Filter table actions....................................................................|
  async do_TableAction(option: TAction) {
    if (option.action === 'edit') {
      this.open_EditUserPOPUP(option.id);
    } else if (option.action === 'detail' && this.userType === UserType.ADMIN) {
      this.router.navigate([`/user-management/users/detail/${option.id}`]);
    } else if (
      option.action === 'detail' &&
      this.userType === UserType.HAIR_DRESSER
    ) {
      this.router.navigate([`/user-management/staffs/detail/${option.id}`]);
    } else if (
      option.action === 'detail' &&
      this.userType === UserType.CUSTOMER
    ) {
      this.router.navigate([`/user-management/customers/detail/${option.id}`]);
    } else if (option.action === 'disable') {
      this.isLoading = true;
      this.userService.changeStatus(option.id).subscribe({
        next: (res: sMsg) => {
          this.isLoading = false;
          this.successMessage.show(res.message);
          this.getUsers(1, this.userType);
        },
        error: (err) => {
          console.log(err);
          this.isLoading = false;
        },
      });
    }
  }

  //!--> Create user popup..........................................................|
  open_CreateUser(requestedBehavior: Behavior) {
    this.modalRef = this.modalService.show(UserFormComponent, {
      initialState: {
        mode: requestedBehavior || Behavior.CREATE_MODE,
        userType: this.userType || '',
      },
      backdrop: 'static',

      class: 'modal-lg modal-dialog-centered',
    });

    this.modalRef.content.closePopup.subscribe(() => {
      this.close_isOpenedPOPUPS();
    });

    this.modalRef.content.closePopupAndReload.subscribe(() => {
      this.close_isOpenPopupAndRELOAD();
    });
  }

  //!--> Close popups...............................................................|
  close_isOpenedPOPUPS() {
    this.modalRef?.hide();
  }

  close_isOpenPopupAndRELOAD() {
    this.modalRef?.hide();
    this.getUsers(1, this.userType);
  }

  //!--> Open edit user popup.......................................................|
  open_EditUserPOPUP(requestedID: string) {
    const userObject = this.filterTable.tableItems.tDescriptions.find(
      (item: any) => item.id === requestedID
    );

    // Current ID
    const id = userObject._id;

    this.modalRef = this.modalService.show(UserFormComponent, {
      initialState: {
        mode: Behavior.EDIT_MODE,
        targetID: id,
        data: userObject,
      },

      class: 'modal-lg modal-dialog-centered',
    });

    this.modalRef.content.closePopup.subscribe(() => {
      this.close_isOpenedPOPUPS();
    });

    this.modalRef.content.closePopupAndReload.subscribe(() => {
      this.close_isOpenPopupAndRELOAD();
    });
  }
}
