import { Component, EventEmitter, Input, Output } from '@angular/core';
import Swal from 'sweetalert2';
import { ButtonItem } from '../../../../core/models/shared/page-title.model';

@Component({
  selector: 'app-popup-title',
  imports: [],
  templateUrl: './popup-title.component.html',
  styleUrl: './popup-title.component.scss',
})
export class PopupTitleComponent {
  @Input() title: string = '';
  @Input() confirmation: boolean = false;

  @Output() close = new EventEmitter<any>();

  confirmationTitle: string = '';

  closeAction() {
    if (this.confirmation) {
      Swal.fire({
        title: 'Are you sure?',
        text: `You want to close this ${this.confirmationTitle} window`,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Yes',
        cancelButtonText: 'No',
      }).then((result) => {
        if (result.isConfirmed) {
          this.close.emit();
        } else {
          console.log('closed');
        }
      });
    } else {
      this.close.emit();
    }
  }

  ngOnInit() {
    this.confirmationTitle = this.title.toLowerCase();
  }
}
