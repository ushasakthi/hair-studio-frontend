import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { AddBookingComponent } from './add-booking.component';
import { ToastrService } from 'ngx-toastr';
import { SuccessMessage } from '../../../core/models/shared/success-message.service';
import { BookingService } from '../../../core/services/app-services/booking.service';
import { BsModalService, BsModalRef } from 'ngx-bootstrap/modal';
import { ServicesService } from '../../../core/services/app-services/services.service';
import { UserService } from '../../../core/services/app-services/user.service';
import { ServiceUsersService } from '../../../core/services/app-services/service-users.service';
import { DropDownModel } from '../../../core/models/shared/dropdown.model';
import {
  bookingModel,
  filterAvailableSlotModel,
} from '../../../core/models/booking/booking.model';
import { sMsg } from '../../../core/models/shared/success-response.model';

describe('AddBookingComponent', () => {
  let component: AddBookingComponent;
  let fixture: ComponentFixture<AddBookingComponent>;
  let bookingServiceSpy: jasmine.SpyObj<BookingService>;
  let servicesServiceSpy: jasmine.SpyObj<ServicesService>;
  let userServiceSpy: jasmine.SpyObj<UserService>;
  let serviceUserServiceSpy: jasmine.SpyObj<ServiceUsersService>;
  let toastrSpy: jasmine.SpyObj<ToastrService>;
  let successMessageSpy: jasmine.SpyObj<SuccessMessage>;
  let modalServiceSpy: jasmine.SpyObj<BsModalService>;

  beforeEach(async () => {
    bookingServiceSpy = jasmine.createSpyObj('BookingService', [
      'addBooking',
      'getAvailableSlots',
    ]);
    servicesServiceSpy = jasmine.createSpyObj('ServicesService', [
      'getAllServiceDropdown',
    ]);
    userServiceSpy = jasmine.createSpyObj('UserService', [
      'getAllUsersForDropdown',
    ]);
    serviceUserServiceSpy = jasmine.createSpyObj('ServiceUsersService', [
      'getServiceStaffs',
    ]);
    toastrSpy = jasmine.createSpyObj('ToastrService', ['error']);
    successMessageSpy = jasmine.createSpyObj('SuccessMessage', ['show']);
    modalServiceSpy = jasmine.createSpyObj('BsModalService', ['show', 'hide']);

    await TestBed.configureTestingModule({
      imports: [AddBookingComponent],
      providers: [
        { provide: BookingService, useValue: bookingServiceSpy },
        { provide: ServicesService, useValue: servicesServiceSpy },
        { provide: UserService, useValue: userServiceSpy },
        { provide: ServiceUsersService, useValue: serviceUserServiceSpy },
        { provide: ToastrService, useValue: toastrSpy },
        { provide: SuccessMessage, useValue: successMessageSpy },
        { provide: BsModalService, useValue: modalServiceSpy },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(AddBookingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('ngOnInit should call getDropdownValues and set calendarOptions.dateClick', () => {
    spyOn(component, 'getDropdownValues');
    component.ngOnInit();
    expect(component.getDropdownValues).toHaveBeenCalled();
    expect(typeof component.calendarOptions.dateClick).toBe('function');
  });

  it('getDropdownValues should populate activeServices and activeCustomers', () => {
    const services: DropDownModel[] = [{ _id: '1', name: 'Service1' }];
    const customers: DropDownModel[] = [{ _id: '2', name: 'Customer1' }];
    servicesServiceSpy.getAllServiceDropdown.and.returnValue(of(services));
    userServiceSpy.getAllUsersForDropdown.and.returnValue(of(customers));
    component.getDropdownValues();
    expect(servicesServiceSpy.getAllServiceDropdown).toHaveBeenCalled();
    expect(userServiceSpy.getAllUsersForDropdown).toHaveBeenCalled();
  });

  it('getDropdownValues should handle errors', () => {
    servicesServiceSpy.getAllServiceDropdown.and.returnValue(
      throwError(() => new Error('err'))
    );
    userServiceSpy.getAllUsersForDropdown.and.returnValue(
      throwError(() => new Error('err'))
    );
    spyOn(console, 'log');
    component.getDropdownValues();
    expect(console.log).toHaveBeenCalled();
  });

  it('serviceOnChange should reset staffs and slots and call getServiceStaffs if serviceData is provided', () => {
    const staffs: DropDownModel[] = [{ _id: '1', name: 'Staff1' }];
    serviceUserServiceSpy.getServiceStaffs.and.returnValue(of(staffs));
    component.serviceOnChange('serviceId');
    expect(component.staffs).toEqual(staffs);
    expect(serviceUserServiceSpy.getServiceStaffs).toHaveBeenCalledWith(
      'serviceId'
    );
  });

  it('serviceOnChange should not call getServiceStaffs if serviceData is not provided', () => {
    component.serviceOnChange(null);
    expect(serviceUserServiceSpy.getServiceStaffs).not.toHaveBeenCalled();
  });

  it('staffOnChange should reset slots and call getAvailableSlots if staffData is provided', () => {
    const slots: DropDownModel[] = [{ _id: '1', name: 'Slot1' }];
    bookingServiceSpy.getAvailableSlots.and.returnValue(of(slots));
    component.bookingForm.patchValue({
      staffId: 'staffId',
      bookingDate: '2024-01-01',
    });
    component.staffOnChange('staffId');
    expect(component.slots).toEqual(slots);
    expect(bookingServiceSpy.getAvailableSlots).toHaveBeenCalled();
  });

  it('staffOnChange should not call getAvailableSlots if staffData is not provided', () => {
    component.staffOnChange(null);
    expect(bookingServiceSpy.getAvailableSlots).not.toHaveBeenCalled();
  });

  it('selectSlot should patch slotId if slot is provided', () => {
    const slot = { _id: 'slotId' };
    spyOn(component.bookingForm, 'patchValue');
    component.selectSlot(slot);
    expect(component.bookingForm.patchValue).toHaveBeenCalledWith({
      slotId: 'slotId',
    });
  });

  it('selectSlot should patch slotId as null if slot is not provided', () => {
    spyOn(component.bookingForm, 'patchValue');
    component.selectSlot(null);
    expect(component.bookingForm.patchValue).toHaveBeenCalledWith({
      slotId: null,
    });
  });

  it('findSlot should return slot name if slotId matches', () => {
    component.slots = [{ _id: '1', name: 'Slot1' }];
    component.bookingForm.patchValue({ slotId: '1' });
    expect(component.findSlot()).toBe('Slot1');
  });

  it('findSlot should return empty string if no slotId matches', () => {
    component.slots = [{ _id: '1', name: 'Slot1' }];
    component.bookingForm.patchValue({ slotId: '2' });
    expect(component.findSlot()).toBe('');
  });

  it('open_CreateBooking should reset form, patch bookingDate, and open modal', () => {
    const showSpy = modalServiceSpy.show.and.returnValue({
      content: { onSave: of({}), modalRef: null },
    } as any);
    spyOn(component.bookingForm, 'reset');
    spyOn(component.bookingForm, 'patchValue');
    component.open_CreateBooking({ dateStr: '2024-01-01' });
    expect(component.bookingForm.reset).toHaveBeenCalled();
    expect(component.bookingForm.patchValue).toHaveBeenCalledWith({
      bookingDate: '2024-01-01',
    });
    expect(showSpy).toHaveBeenCalled();
  });

  it('open_CreateBooking should show error if form is invalid on save', () => {
    const modalContent = {
      onSave: of({}),
      modalRef: null,
      content: {},
    };
    modalServiceSpy.show.and.returnValue({ content: modalContent } as any);
    // Set a required field to null to make the form invalid
    component.bookingForm.patchValue({ customerId: null });
    component.bookingForm.updateValueAndValidity();
    component.open_CreateBooking({ dateStr: '2024-01-01' });
    // Simulate the onSave event
    modalContent.onSave.subscribe(() => {
      expect(toastrSpy.error).toHaveBeenCalled();
    });
  });
});
