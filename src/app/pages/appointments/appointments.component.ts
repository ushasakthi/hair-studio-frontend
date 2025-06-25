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

@Component({
  selector: 'app-appointments',
  imports: [
    DatePickerModule,
    CommonModule,
    ReactiveFormsModule,
    RouterLink,
    PageTitleComponent,
    TodaysAppointmentComponent
  ],
  providers: [BsModalService],

  templateUrl: './appointments.component.html',
  styleUrl: './appointments.component.scss',
})
export class AppointmentsComponent {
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

  constructor(
    private modalService: BsModalService,
    private toastr: ToastrService,
    private bookingService: BookingService,
    private successMessage: SuccessMessage
  ) {}

  ngOnInit() {
    this.dateSelected();
  }

  dateSelected() {
    //   this.isLoading = true;
    //   this.bookingService
    //     .getDateWiseBooking(this.bookingForm.get('date').value)
    //     .subscribe({
    //       next: (res: any) => {
    //         this.isLoading = false;
    //         this.services = res;
    //       },
    //       error: (err: any) => {
    //         this.isLoading = false;
    //         this.isLoading = false;
    //       },
    //     });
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
          this.dateSelected();
        },
        error: (err) => {},
      });
    });
  }
}
