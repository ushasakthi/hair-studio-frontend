import { Component } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { AuthenticationService } from '../../core/services/authentication/authentication.service';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-forgot-password',
  imports: [CommonModule, RouterLink],
  templateUrl: './forgot-password.component.html',
  styleUrl: './forgot-password.component.scss',
})
export class ForgotPasswordComponent {
  load_btn: boolean = false;

  email: any;
  reset_sent: boolean = false;

  constructor(
    private toastr: ToastrService,
    private authenticationService: AuthenticationService
  ) {}

  ngOnInit() {}

  submitReset() {
    if (this.email == null) {
      this.toastr.warning('Email is Required', 'ERROR !!', {
        positionClass: 'toast-top-right',
        closeButton: true,
      });
      return;
    }
    var obj = {
      email: this.email,
    };
    this.load_btn = true;
    // this.authenticationservice.resetPasswordRequest(obj).subscribe(
    //   (data) => {
    //     if (data.status) {
    //       this.load_btn = false;

    //       this.toastr.success('Reset Password Email Has Sent', 'Done !!', {
    //         positionClass: 'toast-top-right',
    //         closeButton: true,
    //       });
    //       this.reset_sent = true;
    //     } else {
    //       this.load_btn = false;
    //       this.toastr.warning(data.err, 'ERROR !!', {
    //         positionClass: 'toast-top-right',
    //         closeButton: true,
    //       });
    //       this.reset_sent = false;
    //     }
    //   },
    //   (error) => {
    //     alert('API ERROR [ERRCODE:001]');
    //   }
    // );
  }
}
