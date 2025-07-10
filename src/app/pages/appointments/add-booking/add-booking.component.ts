import { Component, TemplateRef, ViewChild } from '@angular/core';
import { UserAccess, UserType } from '../../../core/enums/app-enums/user.enum';
import {
  HeaderItems,
  OpenType,
} from '../../../core/models/shared/page-title.model';
import { PageTitleComponent } from '../../../shared/ui/common/page-title/page-title.component';
import { CommonModule } from '@angular/common';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { LoaderComponent } from '../../../shared/ui/common/loader/loader.component';
import moment from 'moment';
import { ToastrService } from 'ngx-toastr';
import { SuccessMessage } from '../../../core/models/shared/success-message.service';
import { BookingService } from '../../../core/services/app-services/booking.service';
import { FullCalendarModule } from '@fullcalendar/angular';
import { CalendarOptions } from '@fullcalendar/core';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { ModalComponent } from '../../../shared/ui/common/modal/modal.component';
import {
  bookingModel,
  filterAvailableSlotModel,
} from '../../../core/models/booking/booking.model';
import { sMsg } from '../../../core/models/shared/success-response.model';
import { ServicesService } from '../../../core/services/app-services/services.service';
import { DropDownModel } from '../../../core/models/shared/dropdown.model';
import { DropdownComponent } from '../../../shared/ui/inputs/dropdown/dropdown.component';
import { UserService } from '../../../core/services/app-services/user.service';
import { ServiceUsersService } from '../../../core/services/app-services/service-users.service';
import { calendarOptionsData } from './utils/_data';
import { fPermissions } from '../../../core/enums/system/permissions.enum';
import { SavedUserModel } from '../../../core/models/user-management/user.model';
import { AuthenticationService } from '../../../core/services/authentication/authentication.service';

@Component({
  selector: 'app-add-booking',
  imports: [
    PageTitleComponent,
    CommonModule,
    LoaderComponent,
    ReactiveFormsModule,
    FullCalendarModule,
    DropdownComponent,
  ],
  providers: [BsModalService],
  templateUrl: './add-booking.component.html',
  styleUrl: './add-booking.component.scss',
})
export class AddBookingComponent {
  loggedUser: SavedUserModel = {} as SavedUserModel;

  UserAccessEnum = UserAccess;
  PermissionEnum = fPermissions;

  isLoading: boolean = false;
  public isSubmitting: boolean = false;

  modalRef?: BsModalRef;
  @ViewChild('bookingModal') bookingModal?: TemplateRef<any>;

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
        link: '/booking-management/appointments',
        active: false,
      },
      {
        name: 'Add Booking',
        link: '',
        active: true,
      },
    ],
  };

  currentDate = moment().startOf('day').format('YYYY-MM-DD');

  bookingForm: FormGroup = new FormGroup({
    customerId: new FormControl(null, [Validators.required]),
    bookingDate: new FormControl(moment().startOf('day').format('YYYY-MM-DD'), [
      Validators.required,
    ]),
    staffId: new FormControl(null, [Validators.required]),
    serviceId: new FormControl(null, [Validators.required]),
    slotId: new FormControl(null, [Validators.required]),
  });

  activeServices: DropDownModel[] = [];
  activeCustomers: DropDownModel[] = [];
  slots: DropDownModel[] = [];
  staffs: DropDownModel[] = [];

  calendarOptions: CalendarOptions = calendarOptionsData;
  constructor(
    public toastr: ToastrService,
    private successMessage: SuccessMessage,
    private bookingService: BookingService,
    private modalService: BsModalService,
    private servicesService: ServicesService,
    private usersService: UserService,
    private serviceUserService: ServiceUsersService,
    private authService: AuthenticationService
  ) {}

  //!-->
  ngOnInit() {
    this.loggedUser = this.authService.loggedUser;

    this.getDropdownValues();
    this.calendarOptions.dateClick = (arg) => this.open_CreateBooking(arg);
    this.getCalendarEvents();
  }

  getCalendarEvents() {
    this.bookingService.getCalendarEvents(this.loggedUser.userType).subscribe({
      next: (res: any) => {
        this.calendarOptions.events = res;
      },
      error: (err: any) => {
        console.log(err);
      },
    });
  }

  getDropdownValues() {
    this.servicesService.getAllServiceDropdown().subscribe({
      next: (res) => {
        this.activeServices = res;
      },
      error: (err) => {
        console.log(err);
      },
    });

    this.usersService.getAllUsersForDropdown(UserType.CUSTOMER).subscribe({
      next: (res) => {
        this.activeCustomers = res;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  serviceOnChange(serviceData: any) {
    this.staffs = [];
    this.bookingForm.patchValue({ staffId: null });

    this.slots = [];
    this.bookingForm.patchValue({ slotId: null });

    if (serviceData) {
      this.serviceUserService.getServiceStaffs(serviceData).subscribe({
        next: (res) => {
          this.staffs = res;
        },
        error: (err) => {
          console.log(err);
        },
      });
    }
  }

  staffOnChange(staffData: any) {
    this.slots = [];
    this.bookingForm.patchValue({ slotId: null });

    if (staffData) {
      const filterObj: filterAvailableSlotModel = {
        staffId: this.bookingForm.get('staffId')?.value || null,
        selectedDate: this.bookingForm.get('bookingDate')?.value || null,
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
      this.bookingForm.patchValue({ slotId: slot?._id });
    } else {
      this.bookingForm.patchValue({ slotId: null });
    }
  }

  //!--> Create booking popup..........................................................|
  open_CreateBooking(selectedDate: any) {
    this.bookingForm.reset();
    this.slots = [];

    if (this.loggedUser.userType == UserType.CUSTOMER) {
      this.bookingForm.patchValue({
        customerId: this.activeCustomers[0]._id,
      });
    }

    this.bookingForm.patchValue({ bookingDate: selectedDate?.dateStr });
    const initialState = {
      title: 'Reserve Booking for ' + selectedDate?.dateStr,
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
      this.isSubmitting = true;
      // this.modalRef.content.isSaving = true;
      if (this.bookingForm.invalid) {
        this.toastr.error('Please fill the details correctly', 'Error');
        return;
      }

      const formValue: bookingModel = {
        ...formData,
      };

      this.bookingService.addBooking(formValue).subscribe({
        next: (data: sMsg) => {
          this.isSubmitting = false;
          this.successMessage.show(data.message);
          this.modalService.hide();
          this.getCalendarEvents();
        },
        error: (err) => {
          this.isSubmitting = false;
        },
      });

      this.isSubmitting = false;
    });
  }

  findSlot() {
    if (this.bookingForm.controls?.slotId != null) {
      const selectedSlot = this.slots.find(
        (item) => item._id === this.bookingForm.controls?.slotId.value
      );
      if (selectedSlot) {
        return selectedSlot.name;
      }
    }

    return '';
  }
}
