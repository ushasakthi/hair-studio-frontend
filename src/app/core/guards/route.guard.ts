import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot } from '@angular/router';
import { AuthenticationService } from '../services/authentication/authentication.service';

@Injectable({
  providedIn: 'root',
})
export class RouteGuard {
  constructor(private authenticationService: AuthenticationService) {}

  canActivate(route: ActivatedRouteSnapshot) {
    const permission: number = route.data['permission'];
    // const access = this.accessControlService.confirm_exactOneAccess(permission);

    // if (!access) {
    //   this.authenticationService.logout();
    // }

    return true;
  }
}
