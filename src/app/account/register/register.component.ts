import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { DropDownModel } from '../../core/models/shared/dropdown.model';
import {
  verificationOptions,
  genderOptions,
} from '../../pages/users/user-form/utils/_data';
import { SuccessMessage } from '../../core/models/shared/success-message.service';
import {
  FormControl,
  FormGroup,
  Validators,
  AbstractControl,
  ValidatorFn,
  ReactiveFormsModule,
} from '@angular/forms';
import { UserType } from '../../core/enums/app-enums/user.enum';
import { ToastrService } from 'ngx-toastr';
import { sMsg } from '../../core/models/shared/success-response.model';
import { RegisterUserModel } from '../../core/models/user-management/user.model';
import { CommonModule } from '@angular/common';
import { DropdownComponent } from '../../shared/ui/inputs/dropdown/dropdown.component';
import { InputFieldComponent } from '../../shared/ui/inputs/input-field/input-field.component';
import { AuthenticationService } from '../../core/services/authentication/authentication.service';

@Component({
  selector: 'app-register',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    InputFieldComponent,
    DropdownComponent,
  ],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss',
})
export class RegisterComponent {
  registration_completed: boolean = false;
  add_request_sent: boolean = false;
  show_registration_form: boolean = true;

  verificationTypes: DropDownModel[] = verificationOptions;
  genderOptions: DropDownModel[] = genderOptions;

  // Password match validator function
  static passwordsMatchValidator: ValidatorFn = (form: AbstractControl) => {
    const password = form.get('password')?.value;
    const confirmPassword = form.get('confirmPassword')?.value;
    return password === confirmPassword ? null : { passwordsMismatch: true };
  };

  userForm: FormGroup = new FormGroup(
    {
      name: new FormControl('', [
        Validators.required,
        Validators.pattern('^[a-zA-Z0-9/ ]+$'),
        Validators.minLength(3),
        Validators.maxLength(100),
      ]),
      email: new FormControl('', [Validators.required, Validators.email]),
      mobile: new FormControl(null),
      userType: new FormControl(null, [Validators.required]),
      addessLine1: new FormControl(null),
      city: new FormControl(null),
      verificationType: new FormControl(null, [Validators.required]),
      verificationNumber: new FormControl('', [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(50),
      ]),
      gender: new FormControl(null),
      password: new FormControl('', [
        Validators.required,
        Validators.pattern('^(?=.*\\d)(?=.*[a-z]).{6,20}$'),
      ]),
      confirmPassword: new FormControl('', [Validators.required]),
    },
    { validators: RegisterComponent.passwordsMatchValidator }
  );

  constructor(
    private router: Router,
    private successMessage: SuccessMessage,
    private authService: AuthenticationService,
    public toastr: ToastrService
  ) {}

  ngOnInit() {
    this.userForm.patchValue({ userType: UserType.CUSTOMER });
  }

  //! Getter methods to access form controls easily from the template
  get userDetails() {
    return this.userForm.controls;
  }

  backLogin() {
    this.router.navigate(['/account/login']);
  }

  Register() {
    console.log('jjj');
    // Show error when form is invalid
    if (this.userForm.invalid) {
      this.toastr.error('Please fill the details correctly.');
      return;
    }

    this.add_request_sent = true;
    const formValue: RegisterUserModel = {
      ...this.userForm.value,
    };

    this.authService.register(formValue).subscribe({
      next: (data: sMsg) => {
        this.registration_completed = true;
        this.add_request_sent = false;
        this.show_registration_form = false;

        this.successMessage.show(data.message);
      },
      error: (err) => {
        this.add_request_sent = false;
      },
    });
  }

  get password() {
    return this.userForm.get('password');
  }

  get confirmPassword() {
    return this.userForm.get('confirmPassword');
  }

  get passwordsMismatch() {
    return this.userForm.hasError('Confirm Password Does Not Match');
  }
}
