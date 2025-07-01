import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  UntypedFormBuilder,
  UntypedFormGroup,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import Swal from 'sweetalert2';
import { LoginReqModel } from '../../core/models/authentication/login-req.model';
import { LoginResModel } from '../../core/models/authentication/login-res.model';
import { AuthenticationService } from '../../core/services/authentication/authentication.service';
import { CommonModule, NgClass } from '@angular/common';
@Component({
  selector: 'app-login',
  imports: [
    CommonModule,
    NgClass,
    ReactiveFormsModule,
    FormsModule,
    RouterLink,
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  loginForm: FormGroup;
  submitted: boolean = false;
  isLoading: boolean = false;
  error: string = '';
  returnUrl: string = '';
  pwdType = 'password';
  year: number = new Date().getFullYear();

  constructor(
    private formBuilder: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private authenticationService: AuthenticationService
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
    this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/';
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

  //!--> Form submit ................................................................................|
  onSubmit() {
    this.submitted = true;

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

      this.authenticationService.login(user).subscribe({
        next: (data: LoginResModel) => {
          if (data) {
            this.authenticationService.setConfigurationData(data);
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
