import { Component, TemplateRef, ViewChild } from '@angular/core';
import {
  HeaderItems,
  OpenType,
} from '../../../core/models/shared/page-title.model';
import { BookingService } from '../../../core/services/app-services/booking.service';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { SuccessMessage } from '../../../core/models/shared/success-message.service';
import { LoaderComponent } from '../../../shared/ui/common/loader/loader.component';
import { PageTitleComponent } from '../../../shared/ui/common/page-title/page-title.component';
import { CommonModule } from '@angular/common';
import { BookingStatus } from '../../../core/enums/app-enums/booking.enum';
import { sMsg } from '../../../core/models/shared/success-response.model';
import { ToastrService } from 'ngx-toastr';
import { fPermissions } from '../../../core/enums/system/permissions.enum';
import { UserAccess, UserType } from '../../../core/enums/app-enums/user.enum';
import { AccessDirective } from '../../../core/directives/access.directive';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import moment from 'moment';
import {
  bookingModel,
  filterAvailableSlotModel,
} from '../../../core/models/booking/booking.model';
import { ModalComponent } from '../../../shared/ui/common/modal/modal.component';
import { DropDownModel } from '../../../core/models/shared/dropdown.model';
import { UserService } from '../../../core/services/app-services/user.service';
import { ServiceUsersService } from '../../../core/services/app-services/service-users.service';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { DatePickerComponent } from '../../../shared/ui/inputs/date-picker/date-picker.component';
import { DropdownComponent } from '../../../shared/ui/inputs/dropdown/dropdown.component';

@Component({
  selector: 'app-appointment-view',
  imports: [
    CommonModule,
    LoaderComponent,
    PageTitleComponent,
    AccessDirective,
    DatePickerComponent,
    DropdownComponent,
    RouterLink,
  ],
  providers: [BsModalService],
  templateUrl: './appointment-view.component.html',
  styleUrl: './appointment-view.component.scss',
})
export class AppointmentViewComponent {
  isLoading: boolean = false;
  currentId: string = '';
  appointment_details: any;
  bookingSlots: any = [];
  bookingLogs: any = [];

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
        link: '/booking-management/appointments',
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

  currentDate = new Date();

  modalRef?: BsModalRef;
  @ViewChild('rescheduleModal') rescheduleModal?: TemplateRef<any>;

  isSubmitting: boolean = false;
  rescheduleForm: FormGroup = new FormGroup({
    customerId: new FormControl(null, [Validators.required]),
    bookingDate: new FormControl(moment().startOf('day').format('YYYY-MM-DD'), [
      Validators.required,
    ]),
    staffId: new FormControl(null, [Validators.required]),
    serviceId: new FormControl(null, [Validators.required]),
    slotId: new FormControl(null, [Validators.required]),
  });

  slots: DropDownModel[] = [];
  staffs: DropDownModel[] = [];

  constructor(
    private bookingService: BookingService,
    private activeRoute: ActivatedRoute,
    private successMessage: SuccessMessage,
    private toastr: ToastrService,
    private serviceUserService: ServiceUsersService,
    private modalService: BsModalService,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    this.route.params.subscribe((params) => {
      const id = params['id']; // or whatever your param is called
      this.getDetails(id);
    });
  }

  getDetails(id: any) {
    this.isLoading = true;
    this.currentId = id;
    this.bookingService.getBooking(this.currentId).subscribe({
      next: (res: any) => {
        this.isLoading = false;
        this.appointment_details = res.booking;
        this.bookingSlots = res.bookingSlots;
        this.bookingLogs = res.bookingLogs;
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
        this.getDetails(this.currentId);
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
      return (
        [
          this.BookingStatusEnum.ACTIVE,
          this.BookingStatusEnum.COMPLETE,
          this.BookingStatusEnum.RESCHEDULE,
          this.BookingStatusEnum.CANCEL,
          this.BookingStatusEnum.RESCHEDULE,
        ].includes(this.appointment_details.status) ||
        this.bookingLogs.filter(
          (item: any) => item.toStatus == BookingStatus.CONFIRM
        ).length == 0
      );
    } else if (buttonName == this.BookingStatusEnum.COMPLETE) {
      return (
        [
          this.BookingStatusEnum.COMPLETE,
          this.BookingStatusEnum.RESCHEDULE,
          this.BookingStatusEnum.CANCEL,
        ].includes(this.appointment_details.status) ||
        this.bookingLogs.filter(
          (item: any) => item.toStatus == BookingStatus.ACTIVE
        ).length == 0
      );
    }
    return false;
  }

  serviceOnChange() {
    if (this.bookingSlots[0]?.serviceId) {
      this.serviceUserService
        .getServiceStaffs(this.bookingSlots[0]?.serviceId?._id)
        .subscribe({
          next: (res) => {
            this.staffs = res;
          },
          error: (err) => {
            console.log(err);
          },
        });
    }
  }

  onDateChange(date: any) {
    this.slots = [];

    this.rescheduleForm.patchValue({ slotId: null });

    this.rescheduleForm.patchValue({ staffId: null });
  }
  staffOnChange(staffData: any) {
    this.slots = [];
    this.rescheduleForm.patchValue({ slotId: null });

    if (staffData) {
      const filterObj: filterAvailableSlotModel = {
        staffId: this.rescheduleForm.get('staffId')?.value || null,
        selectedDate:
          moment(this.rescheduleForm.get('bookingDate')?.value).format(
            'YYYY-MM-DD'
          ) || null,
      };

      this.bookingService.getAvailableSlots(filterObj).subscribe({
        next: (res) => {
          this.slots = res;
        },
        error: (err) => {
          console.log(err);
        },
      });
    }
  }

  selectSlot(slot: any) {
    if (slot) {
      this.rescheduleForm.patchValue({ slotId: slot?._id });
    } else {
      this.rescheduleForm.patchValue({ slotId: null });
    }
  }

  findSlot() {
    if (this.rescheduleForm.controls?.slotId != null) {
      const selectedSlot = this.slots.find(
        (item) => item._id === this.rescheduleForm.controls?.slotId.value
      );
      if (selectedSlot) {
        return selectedSlot.name;
      }
    }

    return '';
  }

  //!--> Reschedule booking popup..........................................................|
  open_RescheduleBooking() {
    this.rescheduleForm.reset();
    this.slots = [];

    this.rescheduleForm.patchValue({
      customerId: this.appointment_details?.customerId?._id,
    });
    this.rescheduleForm.patchValue({
      serviceId: this.bookingSlots[0]?.serviceId?._id,
    });
    this.serviceOnChange();

    const initialState = {
      title: 'Rescheule Booking ',
      modalContent: this.rescheduleModal,
      isSaveButtonVisible: true,
      formInstance: this.rescheduleForm,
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
      this.isSubmitting = true;
      // this.modalRef.content.isSaving = true;
      if (this.rescheduleForm.invalid) {
        this.toastr.error('Please fill the details correctly', 'Error');
        return;
      }

      const formValue: bookingModel = {
        prevBookingId: this.currentId,
        ...formData,
      };

      this.bookingService.rescheduleBooking(formValue).subscribe({
        next: (data: sMsg) => {
          this.isSubmitting = false;
          this.successMessage.show(data.message);
          this.modalService.hide();
          this.getDetails(this.currentId);
        },
        error: (err) => {
          this.isSubmitting = false;
        },
      });

      this.isSubmitting = false;
    });
  }
}
