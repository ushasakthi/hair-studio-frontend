import { CommonModule } from '@angular/common';
import {
  Component,
  EventEmitter,
  Input,
  Output,
  TemplateRef,
} from '@angular/core';
import { FormGroup } from '@angular/forms';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';

@Component({
  selector: 'app-modal',
  imports: [CommonModule],
  providers: [BsModalService],
  templateUrl: './modal.component.html',
  styleUrl: './modal.component.scss',
})
export class ModalComponent {
  @Input() title: string = '';
  @Input() modalContent?: TemplateRef<any>;
  @Input() modalClass: string = '';
  @Input() isSaveButtonVisible: boolean = true;
  @Input() isSaveButtonDisabled: boolean = false;
  @Input() isSaving: boolean = false;
  @Input() formInstance?: FormGroup;

  @Output() onSave = new EventEmitter<any>();

  modalRef?: BsModalRef;

  constructor() {}

  closeModal() {
    this.modalRef?.hide();
  }

  saveModalData() {
    this.onSave.emit(this.formInstance?.value);
  }

  ngOnInit() {}
}
