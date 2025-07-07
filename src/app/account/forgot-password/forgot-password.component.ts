import { Component } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { AuthenticationService } from '../../core/services/authentication/authentication.service';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { sMsg } from '../../core/models/shared/success-response.model';

@Component({
  selector: 'app-forgot-password',
  imports: [CommonModule, RouterLink, FormsModule, ReactiveFormsModule],
  templateUrl: './forgot-password.component.html',
  styleUrl: './forgot-password.component.scss',
})
export class ForgotPasswordComponent {
  load_btn: boolean = false;
  resetForm: FormGroup;

  reset_sent: boolean = false;

  constructor(
    private formBuilder: FormBuilder,
    private toastr: ToastrService,
    private authService: AuthenticationService
  ) {
    this.resetForm = this.formBuilder.group({
      email: new FormControl('', [Validators.required, Validators.email]),
    });
  }

  ngOnInit() {}

  get resetDetails() {
    return this.resetForm.controls;
  }

  submitReset() {
    // Show error when form is invalid
    if (this.resetForm.invalid) {
      this.toastr.error('Please fill the details correctly.');
      return;
    }

    this.load_btn = true;
    this.authService.resetPasswordRequest(this.resetForm.value).subscribe({
      next: (data: sMsg) => {
        this.load_btn = false;
        this.reset_sent = true;

        this.toastr.success('Reset Password Email Has Sent', 'Done !!', {
          positionClass: 'toast-top-right',
          closeButton: true,
        });
      },
      error: (err: any) => {
        this.load_btn = false;
        this.toastr.warning(err, 'ERROR !!', {
          positionClass: 'toast-top-right',
          closeButton: true,
        });
        this.reset_sent = false;
      },
    });
  }
}
