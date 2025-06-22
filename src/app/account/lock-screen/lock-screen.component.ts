import { CommonModule, NgClass } from '@angular/common';
import { Component } from '@angular/core';
import { AuthenticationService } from '../../core/services/authentication/authentication.service';
import { SavedUserModel } from '../../core/models/user-management/user.model';
import {
  FormGroup,
  FormBuilder,
  Validators,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';
import Swal from 'sweetalert2';
import { LoginReqModel } from '../../core/models/authentication/login-req.model';
import { Router } from '@angular/router';
import { LoginResModel } from '../../core/models/authentication/login-res.model';

@Component({
  selector: 'app-lock-screen',
  imports: [CommonModule, NgClass, FormsModule, ReactiveFormsModule],
  templateUrl: './lock-screen.component.html',
  styleUrl: './lock-screen.component.scss',
})
export class LockScreenComponent {
  loginForm: FormGroup;

  pwdType = 'password';
  submitted: boolean = false;
  isLoading: boolean = false;

  constructor(
    private authService: AuthenticationService,
    private formBuilder: FormBuilder,
    private router: Router
  ) {
    this.loginForm = this.formBuilder.group({
      username: ['', Validators.required],
      password: ['', Validators.required],
    });
  }

  //!--> Component load ............................................................................|
  ngOnInit(): void {
    this.loginForm = this.formBuilder.group({
      username: [null, [Validators.required]],
      password: [null, [Validators.required]],
    });
  }

  //!--> Convenience getter for easy access to form fields .........................................|
  get f() {
    return this.loginForm.controls;
  }

  //!--> Show hide password ........................................................................|
  changeVisibility(type: string) {
    if (type === 'password') {
      this.pwdType = 'text';
    } else {
      this.pwdType = 'password';
    }
  }

  loggedUser() {
    const user: SavedUserModel = this.authService.loggedUser;
    return user;
  }

  //!--> Form submit ................................................................................|
  onSubmit() {
    this.submitted = true;
    this.loginForm.patchValue({
      username: this.loggedUser().email,
    });
    // Stop the form when it is invalid
    if (this.loginForm.invalid) {
      return;
    } else {
      // this.isLoading = true;
      const user: LoginReqModel = {
        username: this.loginForm.get('username')?.value,
        password: this.loginForm.get('password')?.value,
      };

      this.isLoading = true;

      this.authService.login(user).subscribe({
        next: (data: LoginResModel) => {
          if (data) {
            this.authService.setConfigurationData(data);
            this.router.navigate(['/home']);
            this.isLoading = false;
          }
        },

        error: (err) => {
          console.log(err);
          this.isLoading = false;
          Swal.fire({
            icon: 'error',
            title: 'Error!',
            text: err,
          });
        },
      });
    }
  }
}
