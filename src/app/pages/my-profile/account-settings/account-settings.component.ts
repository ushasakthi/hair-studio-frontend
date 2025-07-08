import { Component } from '@angular/core';
import {
  FormGroup,
  FormControl,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { DropDownModel } from '../../../core/models/shared/dropdown.model';
import { SuccessMessage } from '../../../core/models/shared/success-message.service';
import { UserService } from '../../../core/services/app-services/user.service';
import {
  verificationOptions,
  genderOptions,
} from '../../users/user-form/utils/_data';
import {
  EditUserModel,
  SavedUserModel,
} from '../../../core/models/user-management/user.model';
import { AuthenticationService } from '../../../core/services/authentication/authentication.service';
import { CommonModule } from '@angular/common';
import { sMsg } from '../../../core/models/shared/success-response.model';
import { DatePickerComponent } from '../../../shared/ui/inputs/date-picker/date-picker.component';
import { DropdownComponent } from '../../../shared/ui/inputs/dropdown/dropdown.component';
import { InputFieldComponent } from '../../../shared/ui/inputs/input-field/input-field.component';

@Component({
  selector: 'app-account-settings',
  imports: [
    ReactiveFormsModule,
    CommonModule,
    InputFieldComponent,
    DatePickerComponent,
    DropdownComponent,
  ],
  templateUrl: './account-settings.component.html',
  styleUrl: './account-settings.component.scss',
})
export class AccountSettingsComponent {
  loggedUser: SavedUserModel = {} as SavedUserModel;
  userDetails: any = {};

  verificationTypes: DropDownModel[] = verificationOptions;
  genderOptions: DropDownModel[] = genderOptions;

  public isSubmitting: boolean = false;
  public submitted: boolean = false;

  userForm: FormGroup = new FormGroup({
    name: new FormControl('', [
      Validators.required,
      Validators.pattern('^[a-zA-Z0-9/ ]+$'),
      Validators.minLength(3),
      Validators.maxLength(100),
    ]),
    mobile: new FormControl(null),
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
  });

  constructor(
    public toastr: ToastrService,
    private successMessage: SuccessMessage,
    private userService: UserService,
    private authService: AuthenticationService
  ) {}

  ngOnInit() {
    this.loggedUser = this.authService.loggedUser;

    this.patchValues();
  }

  get userFormDetails() {
    return this.userForm.controls;
  }

  //!--> Patch values....................................................|
  patchValues() {
    this.userService.findLoggedUser(this.loggedUser.email).subscribe({
      next: (res: any) => {
        this.userDetails = res;

        const selectedUser: EditUserModel = {
          name: this.userDetails.name,
          mobile: this.userDetails.mobile,
          dob: this.userDetails.dob,
          addessLine1: this.userDetails.addessLine1,
          addressLine2: this.userDetails.addressLine2,
          city: this.userDetails.city,
          verificationType: this.userDetails.verificationType,
          verificationNumber: this.userDetails.verificationNumber,
          gender: this.userDetails.gender,
        };

        this.userForm.patchValue(selectedUser);
      },
      error: (err: any) => {},
    });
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

    const formValue: EditUserModel = {
      ...this.userForm.value,
    };

    this.userService.updateUser(this.userDetails._id, formValue).subscribe({
      next: (data: sMsg) => {
        this.isSubmitting = false;
        this.submitted = false;
        this.successMessage.show(data.message);
        this.patchValues();
      },
      error: (err) => {
        this.isSubmitting = false;
        this.submitted = false;
      },
    });
  }
}
