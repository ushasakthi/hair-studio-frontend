import { CommonModule } from '@angular/common';
import { Component, TemplateRef, ViewChild } from '@angular/core';
import { DatePickerModule } from 'primeng/datepicker';
import { NgModule } from '@angular/core';
import { FormGroup, FormControl, ReactiveFormsModule } from '@angular/forms';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { CreateServiceUserModel } from '../../core/models/service-management/service-user.model';
import { sMsg } from '../../core/models/shared/success-response.model';
import { ModalComponent } from '../../shared/ui/common/modal/modal.component';
import { ToastrService } from 'ngx-toastr';
import { bookingModel } from '../../core/models/booking/booking.model';
import { BookingService } from '../../core/services/app-services/booking.service';
import { SuccessMessage } from '../../core/models/shared/success-message.service';
import moment from 'moment';
import { RouterLink } from '@angular/router';
import {
  HeaderItems,
  OpenType,
} from '../../core/models/shared/page-title.model';
import { UserAccess } from '../../core/enums/app-enums/user.enum';
import { PageTitleComponent } from '../../shared/ui/common/page-title/page-title.component';
import { TodaysAppointmentComponent } from './todays-appointment/todays-appointment.component';
import { AccessDirective } from '../../core/directives/access.directive';
import { fPermissions } from '../../core/enums/system/permissions.enum';
import { SavedUserModel } from '../../core/models/user-management/user.model';
import { AuthenticationService } from '../../core/services/authentication/authentication.service';

@Component({
  selector: 'app-appointments',
  imports: [
    DatePickerModule,
    CommonModule,
    ReactiveFormsModule,
    RouterLink,
    PageTitleComponent,
    TodaysAppointmentComponent,
    AccessDirective,
  ],
  providers: [BsModalService],

  templateUrl: './appointments.component.html',
  styleUrl: './appointments.component.scss',
})
export class AppointmentsComponent {
  loggedUser: SavedUserModel = {} as SavedUserModel;

  UserAccessEnum = UserAccess;
  PermissionEnum = fPermissions;
  moment = moment;
  isLoading: boolean = false;

  //!--> Page tiele data structure...................................................|
  headerItems: HeaderItems = {
    title: 'Bookings',
    button: {
      show: false,
      permission: [UserAccess.ADMIN],
      action: OpenType.OPEN_POPUP,
      name: '',
      target: '',
    },
    breadcrumb: [
      {
        name: 'Appointments',
        link: '',
        active: true,
      },
      {
        name: 'Booking Management',
        link: '',
        active: false,
      },
    ],
  };

  modalRef?: BsModalRef;

  @ViewChild('bookingModal') bookingModal?: TemplateRef<any>;

  getBookingForm = new FormGroup({
    date: new FormControl(moment(Date()).format('YYYY-MM-DD')),
  });

  bookingForm = new FormGroup({
    bookingDate: new FormControl(Date()),
    customerId: new FormControl(),
    serviceId: new FormControl(),
    slotFrom: new FormControl(),
    slotTo: new FormControl(),
  });

  isSubmit: boolean = false;
  appointmentLists: any = [];

  constructor(
    private modalService: BsModalService,
    private toastr: ToastrService,
    private bookingService: BookingService,
    private successMessage: SuccessMessage,
    private authService: AuthenticationService
  ) {}

  ngOnInit() {
    this.loggedUser = this.authService.loggedUser;
    this.getAppointmentLists();
  }

  getAppointmentLists() {
    this.isLoading = true;
    this.bookingService
      .getDateWiseBooking(
        this.loggedUser.userType,
        moment(this.getBookingForm.get('date')?.value).format('YYYY-MM-DD') ||
          ''
      )
      .subscribe({
        next: (res: any) => {
          this.appointmentLists = res;
          this.isLoading = false;
        },
        error: (err: any) => {
          console.log(err);
          this.isLoading = false;
        },
      });
  }

  // service user modal
  openAddBookingModal() {
    const initialState = {
      title: 'Add Booking',
      modalContent: this.bookingModal,
      isSaveButtonVisible: true,
      formInstance: this.bookingForm,
    };
    const config = {
      class: 'modal-md modal-dialog-centered',
    };

    this.modalRef = this.modalService.show(ModalComponent, {
      initialState,
      ...config,
    });
    this.modalRef.content.modalRef = this.modalRef;

    this.modalRef.content.onSave.subscribe((formData: any) => {
      this.isSubmit = true;

      if (this.bookingForm.invalid) {
        this.toastr.error('Please fill the details correctly', 'Error');
        return;
      }

      const formValue: bookingModel = {
        ...formData,
      };

      this.bookingService.addBooking(formValue).subscribe({
        next: (data: sMsg) => {
          this.isSubmit = false;
          this.successMessage.show(data.message);
          this.modalService.hide();
          this.getAppointmentLists();
        },
        error: (err) => {
          this.isSubmit = false;
        },
      });
    });
  }
}
