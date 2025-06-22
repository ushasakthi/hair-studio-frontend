import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ControlAction } from '../../../../core/enums/shared/action.enum';
import Swal from 'sweetalert2';
import { DetailButtonModel } from '../../../../core/models/shared/detail-button.model';
import { CommonModule } from '@angular/common';
import { AccessDirective } from '../../../../core/directives/access.directive';

@Component({
  selector: 'app-detail-options',
  imports: [CommonModule, AccessDirective],
  templateUrl: './detail-options.component.html',
  styleUrl: './detail-options.component.scss',
})
export class DetailOptionsComponent {
  @Input() target: string = '';
  @Input() id: string = '';
  @Input() status: boolean = false;
  @Input() deleteBtn: boolean = false;

  // for permissions
  @Input() edit: any = [];
  @Input() manage: any = [];
  @Input() delete: any = [];

  @Output() handleAction = new EventEmitter();

  setAction(action: string) {
    const handler: DetailButtonModel = {
      targetId: this.id,
      action: action,
    };

    if (action === ControlAction.Edit) {
      this.handleAction.emit(handler);
    }

    if (action === ControlAction.Manage) {
      let task = null;

      if (this.status === false) {
        task = 'enable';
      } else {
        task = 'disable';
      }

      Swal.fire({
        title: 'Confirmation',
        text: `Are you sure you want to ${task} this ${this.target}?`,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Yes',
        cancelButtonText: 'No',
      }).then((result) => {
        if (result.isConfirmed) {
          this.handleAction.emit(handler);
        } else {
          console.log('closed');
        }
      });
    }

    if (action === ControlAction.Delete) {
      Swal.fire({
        title: 'Confirmation',
        text: `Are you sure you want to delete this ${this.target}?`,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Yes',
        cancelButtonText: 'No',
      }).then((result) => {
        if (result.isConfirmed) {
          this.handleAction.emit(handler);
        } else {
          console.log('closed');
        }
      });
    }
  }
}
