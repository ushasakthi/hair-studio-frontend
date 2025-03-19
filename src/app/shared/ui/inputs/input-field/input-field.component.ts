import { CommonModule, NgClass, NgIf } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-input-field',
  imports: [ReactiveFormsModule, CommonModule, FormsModule],
  templateUrl: './input-field.component.html',
  styleUrl: './input-field.component.scss',
})
export class InputFieldComponent {
  @Input({ required: true }) inputId = '';
  @Input() type = 'text';
  @Input() label = '';
  @Input() placeHolder = '';
  @Input() maxLength = '';
  @Input() mandatory = false;
  @Input() readonly = false;
  @Input() isSubmit = false;
  @Input() emptyError = '';
  @Input() validationError = '';
  @Input() customPlaceholder = '';
  @Input() blockSpaces = false;
  @Input() control = new FormControl();

  onFocus() {
    if (this.control.value === 0 && this.type === 'number') {
      this.control.patchValue(null);
      this.control.markAsTouched();
      this.control.updateValueAndValidity();
    }
  }

  onBlur() {
    const value = this.control.value;
    if (!value && this.type === 'number') {
      this.control.patchValue(0);
    }
  }

  onInput(event: Event) {
    console.log(this.control.hasError('required'));
    const inputElement = event.target as HTMLInputElement;
    let inputValue = inputElement.value;

    // Remove spaces if blockSpaces is enabled
    if (this.blockSpaces) {
      inputValue = inputValue.replace(/\s/g, '');
    }

    if (this.type === 'number') {
      const numericValue = parseFloat(inputValue);
      this.control.setValue(isNaN(numericValue) ? null : numericValue);
    } else {
      this.control.setValue(inputValue);
    }
  }
}
