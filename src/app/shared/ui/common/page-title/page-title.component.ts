import { CommonModule, NgClass } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import {
  HeaderItems,
  OpenType,
} from '../../../../core/models/shared/page-title.model';
import { AccessDirective } from '../../../../core/directives/access.directive';

@Component({
  selector: 'app-page-title',
  imports: [CommonModule, AccessDirective, RouterLink],
  templateUrl: './page-title.component.html',
  styleUrl: './page-title.component.scss',
})
export class PageTitleComponent {
  @Input() content: HeaderItems = new HeaderItems();
  @Output() openPopup = new EventEmitter<any>();

  constructor(private router: Router) {}

  headerAction() {
    if (this.content?.button?.action === OpenType.OPEN_NULL) {
      return;
    } else if (this.content?.button?.action === OpenType.OPEN_PAGE) {
      this.router.navigate([`${this.content.button.target}`]);
    } else if (this.content?.button?.action === OpenType.OPEN_POPUP) {
      this.openPopup.emit(this.content.button.target);
    }
  }
}
