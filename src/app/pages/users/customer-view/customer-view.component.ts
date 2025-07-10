import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { BsModalService, BsModalRef } from 'ngx-bootstrap/modal';
import { ControlAction } from '../../../core/enums/shared/action.enum';
import { Behavior } from '../../../core/enums/shared/behavior.enum';
import { DetailButtonModel } from '../../../core/models/shared/detail-button.model';
import {
  HeaderItems,
  OpenType,
} from '../../../core/models/shared/page-title.model';
import { UserService } from '../../../core/services/app-services/user.service';
import { DetailOptionsComponent } from '../../../shared/ui/common/detail-options/detail-options.component';
import { LoaderComponent } from '../../../shared/ui/common/loader/loader.component';
import { PageTitleComponent } from '../../../shared/ui/common/page-title/page-title.component';
import { UserFormComponent } from '../user-form/user-form.component';
import { SuccessMessage } from '../../../core/models/shared/success-message.service';
import { sMsg } from '../../../core/models/shared/success-response.model';
import { UserAccess, UserType } from '../../../core/enums/app-enums/user.enum';
import { fPermissions } from '../../../core/enums/system/permissions.enum';
import { AccessDirective } from '../../../core/directives/access.directive';
import { BookingService } from '../../../core/services/app-services/booking.service';
import { BookingStatus } from '../../../core/enums/app-enums/booking.enum';

@Component({
  selector: 'app-customer-view',
  imports: [
    LoaderComponent,
    PageTitleComponent,
    CommonModule,
    DetailOptionsComponent,
    AccessDirective,
    RouterLink,
  ],
  providers: [BsModalService],
  templateUrl: './customer-view.component.html',
  styleUrl: './customer-view.component.scss',
})
export class CustomerViewComponent {
  UserAccessEnum = UserAccess;
  PermissionEnum = fPermissions;

  isLoading: boolean = false;
  currentId: string = '';
  selectedUser: any;

  modalRef?: BsModalRef;

  //!--> Page tiele data structure...................................................|
  headerItems: HeaderItems = {
    title: 'Customer Details',
    button: {
      show: false,
      action: OpenType.OPEN_NULL,
      name: '',
      target: '',
    },
    breadcrumb: [
      {
        name: 'User management',
        link: '',
        active: false,
      },
      {
        name: 'Customers',
        link: `/user-management/users/${UserType.CUSTOMER}`,
        active: false,
      },
      {
        name: 'Details',
        link: '',
        active: true,
      },
    ],
  };

  editPermission: any = [[UserAccess.ADMIN], fPermissions.EDIT_CUSTOMER];

  customerBookings: any = [];
  BookingStatusEnum = BookingStatus;

  constructor(
    private userService: UserService,
    private route: ActivatedRoute,
    private modalService: BsModalService,
    private successMessage: SuccessMessage,
    private bookingService: BookingService
  ) {}

  ngOnInit() {
    this.route.params.subscribe((params) => {
      this.currentId = params['id']; // or whatever your param is called
      this.getDetails();
    });
  }

  getDetails() {
    this.isLoading = true;
    this.userService.getUser(this.currentId).subscribe({
      next: (res: any) => {
        this.isLoading = false;
        this.selectedUser = res;
      },
      error: (err: any) => {
        this.isLoading = false;
        this.isLoading = false;
      },
    });

    this.bookingService.getCustomerBookings(this.currentId).subscribe({
      next: (res: any) => {
        this.customerBookings = res;
      },
      error: (err: any) => {},
    });
  }

  handleAction(task: DetailButtonModel) {
    if (task.action === ControlAction.Edit) {
      this.open_EditUserPOPUP();
    }

    if (task.action === ControlAction.Manage) {
      this.userService.changeStatus(task.targetId).subscribe({
        next: (res: sMsg) => {
          this.successMessage.show(res.message);
          this.getDetails();
        },
        error: (err: any) => {
          console.log(err);
          this.isLoading = false;
        },
      });
    }
  }

  //!--> Open edit user popup.......................................................|
  open_EditUserPOPUP() {
    // Current ID

    this.modalRef = this.modalService.show(UserFormComponent, {
      initialState: {
        mode: Behavior.EDIT_MODE,
        targetID: this.selectedUser.id,
        data: this.selectedUser,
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

  //!--> Close popups...............................................................|
  close_isOpenedPOPUPS() {
    this.modalRef?.hide();
  }

  close_isOpenPopupAndRELOAD() {
    this.modalRef?.hide();
    this.getDetails();
  }
}
