import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {
  FormsModule,
  ReactiveFormsModule,
  FormGroup,
  FormBuilder,
  FormControl,
  Validators,
  ValidatorFn,
  AbstractControl,
} from '@angular/forms';
import { RouterLink, ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AuthenticationService } from '../../core/services/authentication/authentication.service';
import { sMsg } from '../../core/models/shared/success-response.model';

@Component({
  selector: 'app-reset-password',
  imports: [CommonModule, RouterLink, FormsModule, ReactiveFormsModule],
  templateUrl: './reset-password.component.html',
  styleUrl: './reset-password.component.scss',
})
export class ResetPasswordComponent {
  email: any;
  v_code: any;

  resetForm: FormGroup;

  add_request_sent: boolean = false;

  // Password match validator function
  static passwordsMatchValidator: ValidatorFn = (form: AbstractControl) => {
    const password = form.get('password')?.value;
    const confirmPassword = form.get('confirmPassword')?.value;
    return password === confirmPassword ? null : { passwordsMismatch: true };
  };

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private authService: AuthenticationService,
    private route: ActivatedRoute,
    private toastr: ToastrService
  ) {
    this.resetForm = this.formBuilder.group(
      {
        password: new FormControl('', [
          Validators.required,
          Validators.pattern('^(?=.*\\d)(?=.*[a-z]).{6,20}$'),
        ]),
        confirmPassword: new FormControl('', [Validators.required]),
      },
      { validators: ResetPasswordComponent.passwordsMatchValidator }
    );
  }

  ngOnInit() {
    this.email = this.route.snapshot.queryParams['email'];
    this.v_code = this.route.snapshot.queryParams['code'];
  }
  get password() {
    return this.resetForm.get('password');
  }

  get confirmPassword() {
    return this.resetForm.get('confirmPassword');
  }

  get passwordsMismatch() {
    return this.resetForm.hasError('Confirm Password Does Not Match');
  }

  Submit() {
    // Show error when form is invalid
    if (this.resetForm.invalid) {
      this.toastr.error('Please fill the details correctly.');
      return;
    }

    this.add_request_sent = true;

    const formValue = {
      email: this.email,
      v_code: this.v_code,
      ...this.resetForm.value,
    };

    this.authService.resetPassword(formValue).subscribe({
      next: (data: sMsg) => {
        this.add_request_sent = false;
        this.toastr.success('Password Updated', 'Done !!', {
          positionClass: 'toast-top-right',
          closeButton: true,
        });
        this.router.navigate(['/account/login']);
      },
      error: (err: any) => {
        this.add_request_sent = false;
        this.toastr.warning(err, 'ERROR !!', {
          positionClass: 'toast-top-right',
          closeButton: true,
        });
      },
    });
  }
}
