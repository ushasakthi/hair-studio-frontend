import { Component } from '@angular/core';
import {
  HeaderItems,
  OpenType,
} from '../../../core/models/shared/page-title.model';
import { BookingService } from '../../../core/services/app-services/booking.service';
import { ActivatedRoute } from '@angular/router';
import { SuccessMessage } from '../../../core/models/shared/success-message.service';
import { LoaderComponent } from '../../../shared/ui/common/loader/loader.component';
import { PageTitleComponent } from '../../../shared/ui/common/page-title/page-title.component';
import { CommonModule } from '@angular/common';
import { BookingStatus } from '../../../core/enums/app-enums/booking.enum';
import { sMsg } from '../../../core/models/shared/success-response.model';
import { ToastrService } from 'ngx-toastr';
import { fPermissions } from '../../../core/enums/system/permissions.enum';
import { UserAccess } from '../../../core/enums/app-enums/user.enum';
import { AccessDirective } from '../../../core/directives/access.directive';

@Component({
  selector: 'app-appointment-view',
  imports: [CommonModule, LoaderComponent, PageTitleComponent, AccessDirective],
  templateUrl: './appointment-view.component.html',
  styleUrl: './appointment-view.component.scss',
})
export class AppointmentViewComponent {
  isLoading: boolean = false;
  currentId: string = '';
  appointment_details: any;
  bookingSlots: any = [];

  UserAccessEnum = UserAccess;
  PermissionEnum = fPermissions;

  //!--> Page tiele data structure...................................................|
  headerItems: HeaderItems = {
    title: 'Appointment',
    button: {
      show: false,
      action: OpenType.OPEN_NULL,
      name: '',
      target: '',
    },
    breadcrumb: [
      {
        name: 'Appointment',
        link: '',
        active: false,
      },
      {
        name: 'Details',
        link: '',
        active: true,
      },
    ],
  };

  public BookingStatusEnum = BookingStatus;
  statusUpdating: boolean = false;

  constructor(
    private bookingService: BookingService,
    private activeRoute: ActivatedRoute,
    private successMessage: SuccessMessage,
    private toastr: ToastrService
  ) {}

  ngOnInit() {
    this.getDetails();
  }

  getDetails() {
    this.isLoading = true;
    this.currentId = this.activeRoute.snapshot.paramMap.get('id') || '';
    this.bookingService.getBooking(this.currentId).subscribe({
      next: (res: any) => {
        this.isLoading = false;
        this.appointment_details = res.booking;
        this.bookingSlots = res.bookingSlots;
        this.headerItems.title = `Appointment Details of ${this.appointment_details.bookingCode}`;
      },
      error: (err: any) => {
        this.toastr.warning(err, 'ERROR !!', {
          positionClass: 'toast-top-right',
          closeButton: true,
        });
        this.isLoading = false;
      },
    });
  }

  changeStatus(status: string) {
    this.statusUpdating = true;
    this.bookingService.updateBookingStatus(this.currentId, status).subscribe({
      next: (data: sMsg) => {
        this.statusUpdating = false;
        this.successMessage.show(data.message);
        this.getDetails();
      },
      error: (err) => {},
    });
  }

  buttonDisabled(buttonName: string) {
    if (buttonName == this.BookingStatusEnum.CANCEL) {
      return [
        this.BookingStatusEnum.ACTIVE,
        this.BookingStatusEnum.COMPLETE,
        this.BookingStatusEnum.CANCEL,
        this.BookingStatusEnum.RESCHEDULE,
      ].includes(this.appointment_details.status);
    } else if (buttonName == this.BookingStatusEnum.PENDING) {
      return [
        this.BookingStatusEnum.PENDING,
        this.BookingStatusEnum.CONFIRM,
        this.BookingStatusEnum.COMPLETE,
        this.BookingStatusEnum.CANCEL,
        this.BookingStatusEnum.ACTIVE,
        this.BookingStatusEnum.RESCHEDULE,
      ].includes(this.appointment_details.status);
    } else if (buttonName == this.BookingStatusEnum.CONFIRM) {
      return [
        this.BookingStatusEnum.CONFIRM,
        this.BookingStatusEnum.ACTIVE,
        this.BookingStatusEnum.COMPLETE,
        this.BookingStatusEnum.CANCEL,
        this.BookingStatusEnum.RESCHEDULE,
      ].includes(this.appointment_details.status);
    } else if (buttonName == this.BookingStatusEnum.ACTIVE) {
      return [
        this.BookingStatusEnum.ACTIVE,
        this.BookingStatusEnum.COMPLETE,
        this.BookingStatusEnum.RESCHEDULE,
        this.BookingStatusEnum.CANCEL,
        this.BookingStatusEnum.RESCHEDULE,
      ].includes(this.appointment_details.status);
    } else if (buttonName == this.BookingStatusEnum.COMPLETE) {
      return [
        this.BookingStatusEnum.COMPLETE,
        this.BookingStatusEnum.RESCHEDULE,
        this.BookingStatusEnum.CANCEL,
      ].includes(this.appointment_details.status);
    }
    return false;
  }
}
