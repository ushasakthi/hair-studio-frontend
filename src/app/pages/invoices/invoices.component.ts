import { Component } from '@angular/core';
import { UserAccess } from '../../core/enums/app-enums/user.enum';
import { Behavior } from '../../core/enums/shared/behavior.enum';
import { fPermissions } from '../../core/enums/system/permissions.enum';
import {
  HeaderItems,
  OpenType,
} from '../../core/models/shared/page-title.model';
import { SavedUserModel } from '../../core/models/user-management/user.model';
import { EvalType } from '../../core/enums/shared/filter-table.enum';
import { InvoiceStatus } from '../../core/enums/app-enums/invoice.enum';
import { BsModalService } from 'ngx-bootstrap/modal';
import { SuccessMessage } from '../../core/models/shared/success-message.service';
import { InvoiceService } from '../../core/services/app-services/invoice.service';
import { AuthenticationService } from '../../core/services/authentication/authentication.service';
import { TAction } from '../../core/models/shared/filter-table.model';
import { CommonModule } from '@angular/common';
import { AccessDirective } from '../../core/directives/access.directive';
import { FilterTableComponent } from '../../shared/ui/common/filter-table/filter-table.component';
import { LoaderComponent } from '../../shared/ui/common/loader/loader.component';
import { PageTitleComponent } from '../../shared/ui/common/page-title/page-title.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-invoices',
  imports: [
    CommonModule,
    PageTitleComponent,
    LoaderComponent,
    FilterTableComponent,
    AccessDirective,
  ],
  templateUrl: './invoices.component.html',
  styleUrl: './invoices.component.scss',
})
export class InvoicesComponent {
  UserAccessEnum = UserAccess;
  PermissionEnum = fPermissions;

  loggedUser: SavedUserModel = {} as SavedUserModel;

  currentPage: number = 1;
  isLoading: boolean = false;
  filter: any = {};

  //!--> Page tiele data structure...................................................|
  headerItems: HeaderItems = {
    title: 'Invoices',
    button: {
      show: false,
      permission: [],
      action: OpenType.OPEN_NULL,
      name: '',
      target: '',
    },
    breadcrumb: [
      {
        name: 'Invoice',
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
          name: 'Invoice Code',
          filter: false,
        },
        {
          name: 'Customer',
          filter: false,
        },
        {
          name: 'Appointment',
          filter: false,
        },
        {
          name: 'Invoice Date',
          filter: false,
        },
        {
          name: 'Invoice Amount',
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
          value: ['invCode'],
        },
        {
          type: EvalType.TEXT,
          value: ['customerName'],
        },
        {
          type: EvalType.TEXT,
          value: ['bookingCode'],
        },
        {
          type: EvalType.DATE,
          value: ['invDate'],
        },
        {
          type: EvalType.NUMBER,
          value: ['grandTotal'],
        },
        {
          type: EvalType.CUSTOM,
          value: ['status'],
          customs: [
            {
              name: InvoiceStatus.PENDING,
              class: 'badge pill-badge rounded-pill text-bg-warning',
            },
            {
              name: InvoiceStatus.CONFIRM,
              class: 'badge pill-badge rounded-pill text-bg-info',
            },
            {
              name: InvoiceStatus.CANCEL,
              class: 'badge pill-badge rounded-pill text-bg-danger',
            },
            {
              name: InvoiceStatus.FINALIZED,
              class: 'badge pill-badge rounded-pill text-bg-success',
            },
          ],
        },
      ],

      actions: {
        show: true,
        target: 'invoices',
        options: {
          detail: {
            status: true,
            permission: [
              [UserAccess.ADMIN, UserAccess.CUSTOMER],
              [fPermissions.VIEW_INVOICE_DETAILS],
            ],
          },
          edit: {
            status: false,
            permission: [[UserAccess.ADMIN], [fPermissions.EDIT_SERVICE]],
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
    private invoiceService: InvoiceService,
    private authService: AuthenticationService,
    private router: Router
  ) {}

  ngOnInit() {
    this.isLoading = true;
    this.loggedUser = this.authService.loggedUser;

    this.getInvoices(1);
  }

  //!--> Get service list........................................................................|
  getInvoices(page: number) {
    this.isLoading = true;
    this.invoiceService
      .getAllInvoices(page, this.filter, this.loggedUser.userType)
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
    this.getInvoices(page);
  }

  actFilter(filter: any) {
    this.filter = filter;
    this.getInvoices(this.currentPage);
  }

  //!--> Filter table actions....................................................................|
  async do_TableAction(option: TAction) {
    if (option.action === 'detail') {
      this.router.navigate([`/collection-management/invoice/${option.id}`]);
    }
  }
}
