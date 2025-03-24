import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { AuthenticationService } from '../services/authentication/authentication.service';
import { PermissionCheckService } from '../services/shared/permission-check.service';
import { UserAccess } from '../enums/app-enums/user.enum';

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
    const permission: UserAccess[] = route.data['permission'];

    const access = this.permissionCheckService.confirm(permission);

    if (!access) {
      this.authenticationService.logout();
      this.router.navigate(['/account/login']);
      return false;
    }

    return access;
  }
}
