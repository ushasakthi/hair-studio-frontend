import { CommonModule, NgClass } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-change-password',
  imports: [CommonModule, RouterLink, NgClass],
  templateUrl: './change-password.component.html',
  styleUrl: './change-password.component.scss',
})
export class ChangePasswordComponent {
  // Password Show/Hide
  oldPassword: string = '';
  newPassword: string = '';
  confirmPassword: string = '';

  oldPasswordVisible: boolean = false;
  newPasswordVisible: boolean = false;
  confirmPasswordVisible: boolean = false;

  // Password validation properties
  newPasswordError: string = '';
  confirmPasswordError: string = '';
  isFormValid: boolean = false;

  // Password regex pattern
  passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

  toggleOldPasswordVisibility(): void {
    this.oldPasswordVisible = !this.oldPasswordVisible;
  }

  toggleNewPassWordVisibility(): void {
    this.newPasswordVisible = !this.newPasswordVisible;
  }

  toggleConfirmPasswordVisibility(): void {
    this.confirmPasswordVisible = !this.confirmPasswordVisible;
  }

  onOldPasswordInput(event: Event): void {
    const inputElement = event.target as HTMLInputElement;
    this.oldPassword = inputElement.value;
    this.validateForm();
  }

  onNewPasswordInput(event: Event): void {
    const inputElement = event.target as HTMLInputElement;
    this.newPassword = inputElement.value;
    this.validateNewPassword();
    this.validateConfirmPassword();
    this.validateForm();
  }

  onConfirmPasswordInput(event: Event): void {
    const inputElement = event.target as HTMLInputElement;
    this.confirmPassword = inputElement.value;
    this.validateConfirmPassword();
    this.validateForm();
  }

  validateNewPassword(): void {
    if (!this.newPassword) {
      this.newPasswordError = 'New password is required';
    } else if (!this.passwordRegex.test(this.newPassword)) {
      this.newPasswordError =
        'Password must contain at least 8 characters, one uppercase letter, one lowercase letter, one number, and one special character (@$!%*?&)';
    } else {
      this.newPasswordError = '';
    }
  }

  validateConfirmPassword(): void {
    if (!this.confirmPassword) {
      this.confirmPasswordError = 'Please confirm your password';
    } else if (this.newPassword && this.confirmPassword !== this.newPassword) {
      this.confirmPasswordError = 'Passwords do not match';
    } else {
      this.confirmPasswordError = '';
    }
  }

  validateForm(): void {
    this.isFormValid =
      !!this.oldPassword &&
      !!this.newPassword &&
      !!this.confirmPassword &&
      !this.newPasswordError &&
      !this.confirmPasswordError;
  }

  onSubmit(): void {
    if (this.isFormValid) {
      // TODO: Implement password change logic
      console.log('Password change submitted');
    }
  }
}
