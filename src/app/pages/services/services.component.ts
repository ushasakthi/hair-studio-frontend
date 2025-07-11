import { Component } from '@angular/core';
import { ServiceFormComponent } from './service-form/service-form.component';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { UserAccess } from '../../core/enums/app-enums/user.enum';
import { Behavior } from '../../core/enums/shared/behavior.enum';
import { EvalType } from '../../core/enums/shared/filter-table.enum';
import { TAction } from '../../core/models/shared/filter-table.model';
import {
  HeaderItems,
  OpenType,
} from '../../core/models/shared/page-title.model';
import { SavedUserModel } from '../../core/models/user-management/user.model';
import { ServicesService } from '../../core/services/app-services/services.service';
import { AuthenticationService } from '../../core/services/authentication/authentication.service';
import { CommonModule } from '@angular/common';
import { FilterTableComponent } from '../../shared/ui/common/filter-table/filter-table.component';
import { LoaderComponent } from '../../shared/ui/common/loader/loader.component';
import { PageTitleComponent } from '../../shared/ui/common/page-title/page-title.component';
import { SuccessMessage } from '../../core/models/shared/success-message.service';
import { sMsg } from '../../core/models/shared/success-response.model';
import { fPermissions } from '../../core/enums/system/permissions.enum';
import { AccessDirective } from '../../core/directives/access.directive';

@Component({
  selector: 'app-services',
  imports: [
    CommonModule,
    PageTitleComponent,
    LoaderComponent,
    FilterTableComponent,
    AccessDirective,
  ],
  providers: [BsModalService],
  templateUrl: './services.component.html',
  styleUrl: './services.component.scss',
})
export class ServicesComponent {
  UserAccessEnum = UserAccess;
  PermissionEnum = fPermissions;
  loggedUser: SavedUserModel = {} as SavedUserModel;
  currentPage: number = 1;
  filter: any = {};

  isLoading: boolean = false;

  modalRef?: BsModalRef;

  //!--> Page tiele data structure...................................................|
  headerItems: HeaderItems = {
    title: 'Services',
    button: {
      show: true,
      permission: [[UserAccess.ADMIN], [fPermissions.ADD_SERVICE]],
      action: OpenType.OPEN_POPUP,
      name: 'Create Service',
      target: Behavior.CREATE_MODE,
    },
    breadcrumb: [
      {
        name: 'Service management',
        link: '',
        active: false,
      },
      {
        name: 'Service',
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
          name: 'Service Name',
          filter: false,
        },
        {
          name: 'Service Price',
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
          value: ['serviceName'],
        },
        {
          type: EvalType.NUMBER,
          value: ['servicePrice'],
        },
        {
          type: EvalType.BOOLEAN,
          value: ['status'],
          true: 'Active',
          false: 'Disabled',
        },
      ],

      actions: {
        show: true,
        target: 'service',
        options: {
          detail: {
            status: false,
            permission: [[UserAccess.ADMIN], [fPermissions.EDIT_SERVICE]],
          },
          edit: {
            status: true,
            permission: [[UserAccess.ADMIN], [fPermissions.EDIT_SERVICE]],
          },
          delete: {
            status: false,
            permission: [UserAccess.ADMIN],
          },
          disable: {
            status: true,
            permission: [
              [UserAccess.ADMIN],
              [fPermissions.ENABLE_DISABLE_SERVICE],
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
    private servicesService: ServicesService,
    private authService: AuthenticationService,
    private modalService: BsModalService,
    private successMessage: SuccessMessage
  ) {}

  ngOnInit() {
    this.isLoading = true;
    this.loggedUser = this.authService.loggedUser;

    this.getServices(1);
  }

  //!--> Get service list........................................................................|
  getServices(page: number) {
    this.isLoading = true;
    this.servicesService.getAllServices(page, this.filter).subscribe({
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
    this.getServices(page);
  }

  actFilter(filter: any) {
    this.filter = filter;
    this.getServices(this.currentPage);
  }

  //!--> Filter table actions....................................................................|
  async do_TableAction(option: TAction) {
    if (option.action === 'edit') {
      this.open_EditServicePOPUP(option.id);
    } else if (option.action === 'detail') {
    } else if (option.action === 'disable') {
      this.isLoading = true;
      this.servicesService.changeStatus(option.id).subscribe({
        next: (res: sMsg) => {
          this.isLoading = false;
          this.successMessage.show(res.message);
          this.getServices(1);
        },
        error: (err) => {
          console.log(err);
          this.isLoading = false;
        },
      });
    }
  }

  //!--> Create service popup..........................................................|
  open_CreateService(requestedBehavior: Behavior) {
    this.modalRef = this.modalService.show(ServiceFormComponent, {
      initialState: {
        mode: requestedBehavior || Behavior.CREATE_MODE,
      },
      backdrop: 'static',

      class: 'modal-md modal-dialog-centered',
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
    this.getServices(1);
  }

  //!--> Open edit service popup.......................................................|
  open_EditServicePOPUP(requestedID: string) {
    const serviceObject = this.filterTable.tableItems.tDescriptions.find(
      (item: any) => item.id === requestedID
    );

    // Current ID
    const id = serviceObject._id;

    this.modalRef = this.modalService.show(ServiceFormComponent, {
      initialState: {
        mode: Behavior.EDIT_MODE,
        targetID: id,
        data: serviceObject,
      },

      class: 'modal-md modal-dialog-centered',
    });

    this.modalRef.content.closePopup.subscribe(() => {
      this.close_isOpenedPOPUPS();
    });

    this.modalRef.content.closePopupAndReload.subscribe(() => {
      this.close_isOpenPopupAndRELOAD();
    });
  }
}
