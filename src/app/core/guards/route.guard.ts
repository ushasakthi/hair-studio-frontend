import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { AuthenticationService } from '../services/authentication/authentication.service';
import { PermissionCheckService } from '../services/shared/permission-check.service';
import { UserAccess } from '../enums/app-enums/user.enum';
import { MainConfigure } from '../enums/system/main-configuration';
import { SavedUserModel } from '../models/user-management/user.model';

@Injectable({
  providedIn: 'root',
})
export class RouteGuard {
  constructor(
    private authenticationService: AuthenticationService,
    private permissionCheckService: PermissionCheckService,
    private router: Router
  ) {}

  canActivate(route: ActivatedRouteSnapshot) {
    const activeUser = localStorage.getItem(MainConfigure.LOGGED_USER);
    const userData: SavedUserModel = JSON.parse(activeUser || '');

    const permission: UserAccess[] = route.data['permission'];
    const number: [] = route.data['number'];

    // Only CUSTOMER and HAIR_DRESSER will be passed here
    if (userData.userType != UserAccess.ADMIN) {
      const isAllowed = this.permissionCheckService.confirm(
        permission.filter((role) => role !== UserAccess.ADMIN)
      );

      if (!isAllowed) {
        this.authenticationService.logout();
        this.router.navigate(['/account/login']);
        return false;
      }

      return true;
    }

    const hasAdmin = permission.includes(UserAccess.ADMIN);

    // If ADMIN is in the roles, use admin check
    if (hasAdmin) {
      const isAdminAllowed = this.permissionCheckService.confirmAdmin(number);

      if (!isAdminAllowed) {
        this.authenticationService.logout();
        this.router.navigate(['/account/login']);
        return false;
      }
    }

    return true;
  }
}
