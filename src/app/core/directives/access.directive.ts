import { Directive, ElementRef, Input, Renderer2 } from '@angular/core';
import { PermissionCheckService } from '../services/shared/permission-check.service';
import { UserAccess } from '../enums/app-enums/user.enum';
import { SavedUserModel } from '../models/user-management/user.model';
import { MainConfigure } from '../enums/system/main-configuration';

@Directive({
  selector: '[Access]',
})
export class AccessDirective {
  @Input() Access: [UserAccess[], any[]] = [[], []];

  constructor(
    private el: ElementRef,
    private renderer: Renderer2,
    private permissionCheckService: PermissionCheckService
  ) {}

  ngOnChanges() {
    const activeUser = localStorage.getItem(MainConfigure.LOGGED_USER);
    const userData: SavedUserModel = JSON.parse(activeUser || '');

    const [roles = [], permNo = []] = this.Access;

    const hasAdmin = roles.includes(UserAccess.ADMIN);

    // Only CUSTOMER and HAIR_DRESSER will be passed here
    if (userData.userType != UserAccess.ADMIN) {
      const isAllowed = this.permissionCheckService.confirm(
        roles.filter((role) => role !== UserAccess.ADMIN)
      );

      this.updateVisibility(isAllowed);
      return;
    }

    // If ADMIN is in the roles, use admin check
    if (hasAdmin) {
      const isAdminAllowed = this.permissionCheckService.confirmAdmin(permNo);
      this.updateVisibility(isAdminAllowed);
      return;
    }
  }

  private updateVisibility(show: boolean) {
    if (show) {
      this.renderer.removeStyle(this.el.nativeElement, 'display');
    } else {
      this.renderer.setStyle(this.el.nativeElement, 'display', 'none');
    }
  }
}
