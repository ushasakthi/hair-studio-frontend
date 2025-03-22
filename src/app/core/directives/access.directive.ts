import { Directive, ElementRef, Input, Renderer2 } from '@angular/core';
import { PermissionCheckService } from '../services/shared/permission-check.service';

@Directive({
  selector: '[appAccess]',
})
export class AccessDirective {
  @Input() Access: any[] = [];

  constructor(
    private el: ElementRef,
    private renderer: Renderer2,
    private permissionCheckService: PermissionCheckService
  ) {}

  ngOnChanges() {
    const accept = this.permissionCheckService.confirm(this.Access);

    if (accept) {
      this.renderer.removeStyle(this.el.nativeElement, 'display');
    } else {
      this.renderer.setStyle(this.el.nativeElement, 'display', 'none');
    }
  }
}
