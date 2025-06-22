import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { DropDownModel } from '../../../../core/models/shared/dropdown.model';
import { MultiSelectModule } from 'primeng/multiselect';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-multiselect',
  imports: [CommonModule, ReactiveFormsModule, MultiSelectModule],
  templateUrl: './multiselect.component.html',
  styleUrl: './multiselect.component.scss',
})
export class MultiselectComponent {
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
