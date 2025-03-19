import { Component } from '@angular/core';
import { PageTitleComponent } from '../../shared/ui/common/page-title/page-title.component';
import { Router, RouterOutlet } from '@angular/router';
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
import { DropdownComponent } from '../../shared/ui/inputs/dropdown/dropdown.component';
import { DropDownModel } from '../../core/models/shared/dropdown.model';
import { UserType } from '../../core/enums/app-enums/user.enum';
import { TAction } from '../../core/models/shared/filter-table.model';
import { DetailButtonModel } from '../../core/models/shared/detail-button.model';
import { ControlAction } from '../../core/enums/shared/action.enum';
import { UserViewComponent } from './user-view/user-view.component';

@Component({
  selector: 'app-users',
  imports: [
    CommonModule,
    PageTitleComponent,
    LoaderComponent,
    FilterTableComponent,
  ],
  providers: [BsModalService],
  templateUrl: './users.component.html',
  styleUrl: './users.component.scss',
})
export class UsersComponent {
  loggedUser: SavedUserModel = {} as SavedUserModel;
  currentPage: number = 1;
  isLoading: boolean = false;

  modalRef?: BsModalRef;

  //!--> Page tiele data structure...................................................|
  headerItems: HeaderItems = {
    title: 'System Users',
    button: {
      show: true,
      permission: 0,
      action: OpenType.OPEN_POPUP,
      name: 'Create system user',
      target: Behavior.CREATE_MODE,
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
    private authService: AuthenticationService,
    private modalService: BsModalService,
    private router: Router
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

  //!--> Filter table actions....................................................................|
  async do_TableAction(option: TAction) {
    if (option.action === 'edit') {
      this.open_EditUserPOPUP(option.id);
    } else if (option.action === 'detail') {
      this.router.navigate([`/user-management/users/detail/${option.id}`]);
    }
  }

  //!--> Create user popup..........................................................|
  open_CreateUser(requestedBehavior: Behavior) {
    this.modalRef = this.modalService.show(UserFormComponent, {
      initialState: {
        mode: requestedBehavior || Behavior.CREATE_MODE,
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
    this.getUsers(this.loggedUser.userType);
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
