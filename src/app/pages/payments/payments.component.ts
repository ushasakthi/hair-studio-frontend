import { Component } from '@angular/core';
import { UserAccess } from '../../core/enums/app-enums/user.enum';
import { fPermissions } from '../../core/enums/system/permissions.enum';
import { SavedUserModel } from '../../core/models/user-management/user.model';
import {
  HeaderItems,
  OpenType,
} from '../../core/models/shared/page-title.model';
import { PaymentStatus } from '../../core/enums/app-enums/payment.enum';
import { EvalType } from '../../core/enums/shared/filter-table.enum';
import { PaymentService } from '../../core/services/app-services/payment.service';
import { AuthenticationService } from '../../core/services/authentication/authentication.service';
import { TAction } from '../../core/models/shared/filter-table.model';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AccessDirective } from '../../core/directives/access.directive';
import { FilterTableComponent } from '../../shared/ui/common/filter-table/filter-table.component';
import { LoaderComponent } from '../../shared/ui/common/loader/loader.component';
import { PageTitleComponent } from '../../shared/ui/common/page-title/page-title.component';

@Component({
  selector: 'app-payments',
  imports: [
    CommonModule,
    PageTitleComponent,
    LoaderComponent,
    FilterTableComponent,
    AccessDirective,
  ],
  templateUrl: './payments.component.html',
  styleUrl: './payments.component.scss',
})
export class PaymentsComponent {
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
        name: 'Payments',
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
          name: 'TXN Code',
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
          name: 'Payment Date',
          filter: false,
        },
        {
          name: 'Due Amount',
          filter: false,
        },
        {
          name: 'Received Amount',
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
          value: ['txnCode'],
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
          value: ['paymentDate'],
        },
        {
          type: EvalType.NUMBER,
          value: ['amount'],
        },
        {
          type: EvalType.NUMBER,
          value: ['receivedAmount'],
        },
        {
          type: EvalType.CUSTOM,
          value: ['status'],
          customs: [
            {
              name: PaymentStatus.PENDING,
              class: 'badge pill-badge rounded-pill text-bg-warning',
            },
            {
              name: PaymentStatus.CONFIRM,
              class: 'badge pill-badge rounded-pill text-bg-info',
            },
            {
              name: PaymentStatus.CANCEL,
              class: 'badge pill-badge rounded-pill text-bg-danger',
            },
            {
              name: PaymentStatus.RECEIVED,
              class: 'badge pill-badge rounded-pill text-bg-success',
            },
          ],
        },
      ],

      actions: {
        show: true,
        target: 'payments',
        options: {
          detail: {
            status: true,
            permission: [
              [UserAccess.ADMIN, UserAccess.CUSTOMER],
              [fPermissions.VIEW_PAYMENT_DETAILS],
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
    private paymentService: PaymentService,
    private authService: AuthenticationService,
    private router: Router
  ) {}

  ngOnInit() {
    this.isLoading = true;
    this.loggedUser = this.authService.loggedUser;

    this.getPayments(1);
  }

  getPayments(page: number) {
    this.isLoading = true;
    this.paymentService
      .getAllPayments(page, this.filter, this.loggedUser.userType)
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

  actFilter(filter: any) {
    this.filter = filter;
    this.getPayments(this.currentPage);
  }

  changePage(page: number) {
    this.filterTable.paginationItems.currentPage = page;
    this.getPayments(page);
  }

  //!--> Filter table actions....................................................................|
  async do_TableAction(option: TAction) {
    if (option.action === 'detail') {
      this.router.navigate([`/collection-management/payment/${option.id}`]);
    }
  }
}
