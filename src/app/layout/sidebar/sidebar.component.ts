import { Component } from '@angular/core';
import { NgScrollbarModule } from 'ngx-scrollbar';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule, NgClass, NgFor, NgIf } from '@angular/common';
import { BehaviorSubject } from 'rxjs';
import { MENU } from './menu';
import { MenuItem } from './menu.model';
import { PermissionCheckService } from '../../core/services/shared/permission-check.service';
import { AccessDirective } from '../../core/directives/access.directive';
import { UserAccess } from '../../core/enums/app-enums/user.enum';
import { MainConfigure } from '../../core/enums/system/main-configuration';
import { SavedUserModel } from '../../core/models/user-management/user.model';

@Component({
  selector: 'app-sidebar',
  imports: [
    CommonModule,
    NgScrollbarModule,
    RouterLinkActive,
    RouterLink,
    NgFor,
    NgIf,
  ],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
})
export class SidebarComponent {
  menuItems: any[] = [];

  constructor(private permissionCheckService: PermissionCheckService) {}

  ngOnInit() {
    this.initialize();
  }

  /**
   * Initialize
   */
  initialize(): void {
    this.menuItems = MENU;
  }

  openSectionIndex: number = -1;
  toggleSection(index: number): void {
    if (this.openSectionIndex === index) {
      this.openSectionIndex = -1;
    } else {
      this.openSectionIndex = index;
    }
  }

  isSectionOpen(index: number): boolean {
    return this.openSectionIndex === index;
  }

  //!--> Module blocking level...............................................|
  showModelTab(moduleId: number) {
    const module = this.menuItems.find((item) => item.id === moduleId);

    if (module.subItems || module?.subItems?.length > 0) {
      const modulePermissions = module.subItems.map(
        (item: any) => item.permission
      );
      return this.permissionCheckService.confirmSubMenu(modulePermissions);
    }

    return this.permissionCheckService.confirmMenu(module.permission);
  }

  showSubMenu(permission: any) {
    const activeUser = localStorage.getItem(MainConfigure.LOGGED_USER);
    const userData: SavedUserModel = JSON.parse(activeUser || '');

    const [roles = [], permNo = []] = permission;

    const hasAdmin = roles.includes(UserAccess.ADMIN);

    // Only CUSTOMER and HAIR_DRESSER will be passed here
    if (userData.userType != UserAccess.ADMIN) {
      const isAllowed = this.permissionCheckService.confirm(
        roles.filter((role: any) => role !== UserAccess.ADMIN)
      );

      return isAllowed;
    }

    // If ADMIN is in the roles, use admin check
    if (hasAdmin) {
      const isAdminAllowed = this.permissionCheckService.confirmAdmin(permNo);
      return isAdminAllowed;
    }

    return false;
  }
}
