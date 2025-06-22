import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { DatePickerModule } from 'primeng/datepicker';

@Component({
  selector: 'app-date-picker',
  imports: [DatePickerModule, ReactiveFormsModule, CommonModule],
  templateUrl: './date-picker.component.html',
  styleUrl: './date-picker.component.scss',
})
export class DatePickerComponent {
  @Input() label = '';
  @Input({ required: true }) inputId = '';
  @Input() mandatory = false;
  @Input() customClass = '';
  @Input() isSubmit = false;
  @Input() control = new FormControl();
  @Input() max = '';
  @Input() min = '';
  @Input() emptyError = '';
  @Input() validationError = '';
  @Input() readonly = false;
  @Input() inputType = 'date';
  @Output() dateChange = new EventEmitter<Date>();

  formattedDate: string = '';

  onDateChange(dateString: string) {
    const selectedDate = new Date(dateString);
    this.dateChange.emit(selectedDate);
  }

  ngOnInit() {
    if (this.formattedDate) {
      this.formattedDate = this.control.value.toLocaleString();
    }
  }
}
