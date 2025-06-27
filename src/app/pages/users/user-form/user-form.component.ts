import { Component, EventEmitter, Input, Output } from '@angular/core';
import {
  FormGroup,
  FormBuilder,
  Validators,
  ReactiveFormsModule,
  FormControl,
} from '@angular/forms';
import { Behavior } from '../../../core/enums/shared/behavior.enum';
import { LoaderComponent } from '../../../shared/ui/common/loader/loader.component';
import { CommonModule } from '@angular/common';
import { InputFieldComponent } from '../../../shared/ui/inputs/input-field/input-field.component';
import { UserType } from '../../../core/enums/app-enums/user.enum';
import { DatePickerComponent } from '../../../shared/ui/inputs/date-picker/date-picker.component';
import moment from 'moment';
import { DropdownComponent } from '../../../shared/ui/inputs/dropdown/dropdown.component';
import { DropDownModel } from '../../../core/models/shared/dropdown.model';
import { genderOptions, verificationOptions } from './utils/_data';
import { ToastrService } from 'ngx-toastr';
import { SuccessMessage } from '../../../core/models/shared/success-message.service';
import {
  CreateUserModel,
  EditUserModel,
  GetUserModel,
} from '../../../core/models/user-management/user.model';
import { UserService } from '../../../core/services/app-services/user.service';
import { sMsg } from '../../../core/models/shared/success-response.model';
import { PopupTitleComponent } from '../../../shared/ui/common/popup-title/popup-title.component';
import { SubmitButtonComponent } from '../../../shared/ui/common/submit-button/submit-button.component';

@Component({
  selector: 'app-user-form',
  imports: [
    ReactiveFormsModule,
    CommonModule,
    LoaderComponent,
    InputFieldComponent,
    DatePickerComponent,
    DropdownComponent,
    PopupTitleComponent,
    SubmitButtonComponent,
  ],
  templateUrl: './user-form.component.html',
  styleUrl: './user-form.component.scss',
})
export class UserFormComponent {
  @Input() mode?: Behavior;
  @Input() targetID?: string;
  @Input() data: GetUserModel = {} as GetUserModel;
  @Input() userType?: string;

  @Output() closePopup = new EventEmitter<any>();
  @Output() closePopupAndReload = new EventEmitter<any>();

  public isSubmitting: boolean = false;
  public submitted: boolean = false;

  isLoading: boolean = false;
  edit: boolean = false;
  popUpTitle: string = '';

  // Expose UserType enum to template
  public UserTypeEnum = UserType;

  currentDate = moment().startOf('day').format('YYYY-MM-DD');

  verificationTypes: DropDownModel[] = verificationOptions;
  genderOptions: DropDownModel[] = genderOptions;
  userRoles: DropDownModel[] = [];

  userForm: FormGroup = new FormGroup({
    name: new FormControl('', [
      Validators.required,
      Validators.pattern('^[a-zA-Z0-9/ ]+$'),
      Validators.minLength(3),
      Validators.maxLength(100),
    ]),
    email: new FormControl('', [Validators.required, Validators.email]),
    mobile: new FormControl(null),
    userType: new FormControl(this.userType),
    dob: new FormControl(null),
    addessLine1: new FormControl(null),
    addressLine2: new FormControl(null),
    city: new FormControl(null),
    verificationType: new FormControl(null, [Validators.required]),
    verificationNumber: new FormControl('', [
      Validators.required,
      Validators.minLength(2),
      Validators.maxLength(50),
    ]),
    gender: new FormControl(null),
    status: new FormControl(true),
    roleId: new FormControl(null),
  });

  constructor(
    public toastr: ToastrService,
    private successMessage: SuccessMessage,
    private userService: UserService
  ) {}

  //!-->
  ngOnInit() {
    this.getUserRoles();

    if (this.mode === Behavior.EDIT_MODE) {
      this.patchValues();
      this.edit = true;
    }

    this.popUpTitle =
      this.userType == UserType.ADMIN
        ? ' User'
        : this.userType == UserType.HAIR_DRESSER
        ? ' Staff'
        : this.userType == UserType.CUSTOMER
        ? ' Customer'
        : '';

    this.userForm.patchValue({ userType: this.userType });

    // Conditionally require roleId if in CREATE_MODE and userType is ADMIN
    if (
      this.mode === Behavior.CREATE_MODE &&
      this.userType === UserType.ADMIN
    ) {
      this.userForm.controls['roleId'].setValidators([Validators.required]);
      this.userForm.controls['roleId'].updateValueAndValidity();
    } else {
      this.userForm.controls['roleId'].clearValidators();
      this.userForm.controls['roleId'].updateValueAndValidity();
    }
  }

  getUserRoles() {
    this.userService.getUserRolesForDropdown().subscribe({
      next: (res) => {
        this.userRoles = res;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  //! Getter methods to access form controls easily from the template
  get userDetails() {
    return this.userForm.controls;
  }

  closeModal() {
    this.closePopup.emit();
  }

  closeModelAndReload() {
    this.closePopupAndReload.emit();
  }

  //!--> Patch values....................................................|
  patchValues() {
    const selectedUser: EditUserModel = {
      name: this.data.name,
      mobile: this.data.mobile,
      dob: this.data.dob,
      addessLine1: this.data.addessLine1,
      addressLine2: this.data.addressLine2,
      city: this.data.city,
      verificationType: this.data.verificationType,
      verificationNumber: this.data.verificationNumber,
      gender: this.data.gender,
    };

    this.userForm.patchValue(selectedUser);
    this.userForm.controls['email'].clearValidators();
    this.userForm.controls['email'].updateValueAndValidity();
  }

  //!--> Submit form data.........................................................|
  onSubmit() {
    this.isSubmitting = true;
    // Show error when form is invalid
    if (this.userForm.invalid) {
      this.toastr.error('Please fill the details correctly.');
      return;
    }

    this.submitted = true;

    if (this.mode === Behavior.CREATE_MODE) {
      const formValue: CreateUserModel = {
        ...this.userForm.value,
      };

      this.userService.createNewUser(formValue).subscribe({
        next: (data: sMsg) => {
          this.isSubmitting = false;
          this.submitted = false;

          this.successMessage.show(data.message);
          this.closeModelAndReload();
        },
        error: (err) => {
          this.isSubmitting = false;
          this.submitted = false;
        },
      });
    } else if (this.mode === Behavior.EDIT_MODE) {
      const formValue: EditUserModel = {
        ...this.userForm.value,
      };

      this.userService.updateUser(this.data.id, formValue).subscribe({
        next: (data: sMsg) => {
          this.isSubmitting = false;
          this.submitted = false;
          this.successMessage.show(data.message);
          this.closeModelAndReload();
        },
        error: (err) => {
          this.isSubmitting = false;
          this.submitted = false;
        },
      });
    }
  }

  //!--> Reset form........................................................|
  resetFields() {
    this.userForm.reset({
      name: null,
      email: null,
      mobile: null,
      userType: this.userType,
      dob: null,
      addessLine1: null,
      addressLine2: null,
      city: null,
      verificationType: null,
      verificationNumber: '',
      gender: null,
      status: true,
      roleId: null,
    });
  }
}
