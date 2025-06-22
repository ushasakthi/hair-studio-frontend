import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { SelectModule } from 'primeng/select';
import { DropDownModel } from '../../../../core/models/shared/dropdown.model';

@Component({
  selector: 'app-dropdown',
  imports: [SelectModule, CommonModule, ReactiveFormsModule],
  templateUrl: './dropdown.component.html',
  styleUrl: './dropdown.component.scss',
})
export class DropdownComponent {
  @Input() dropdownId = '';
  @Input() emptyError = '';
  @Input() control = new FormControl();
  @Input() label = '';
  @Input() value = '';
  @Input() isSubmit = false;
  @Input() options: DropDownModel[] = [];
  @Input() mandatory = false;
  @Input() isLoading = false;
  @Input() readonly = false;
  @Input() placeHolder = 'Please select';

  @Output() onChange: EventEmitter<any> = new EventEmitter<any>();
  @Output() optionData: EventEmitter<any> = new EventEmitter<any>();

  onChanged(event: any) {
    this.onChange.emit(event.value);
  }
}
