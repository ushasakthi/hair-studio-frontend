import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-submit-button',
  imports: [CommonModule],
  templateUrl: './submit-button.component.html',
  styleUrl: './submit-button.component.scss',
})
export class SubmitButtonComponent {
  @Input() isSaving: boolean = false;
  @Input() loaderText: string = 'Saving';
  @Input() saveType: string = 'button';
  @Input() reset: boolean = true;
  @Input() cancel: boolean = false;
  @Input() saveText: string = 'Save';

  @Output() saveData = new EventEmitter();
  @Output() resetData = new EventEmitter();
  @Output() cancelData = new EventEmitter();

  resetAction() {
    this.resetData.emit();
  }

  saveAction() {
    if (this.saveType !== 'submit') {
      this.saveData.emit();
    }
  }

  cancelAction() {
    this.cancelData.emit();
  }
}
