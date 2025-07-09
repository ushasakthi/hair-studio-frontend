import { Injectable } from '@angular/core';
import { MainConfigure } from '../../enums/system/main-configuration';
import { SavedUserModel } from '../../models/user-management/user.model';
import { UserAccess } from '../../enums/app-enums/user.enum';

@Injectable({ providedIn: 'root' })
export class PermissionCheckService {
  //!--> Check single exact want true.................................|
  confirm(requestPermissionTypes: any[]) {
    const activeUser = localStorage.getItem(MainConfigure.LOGGED_USER);
    const userData: SavedUserModel = JSON.parse(activeUser || '');
    const activeType = userData.userType;

    const status = requestPermissionTypes.includes(activeType);
    return status;
  }

  confirmAdmin(permNo: any[]) {
    const activeUser = localStorage.getItem(MainConfigure.LOGGED_USER);
    const userData: SavedUserModel = JSON.parse(activeUser || '');
    const activePermissions = userData.permissions;

    if (permNo[0] == 0) {
      return true;
    }

    const status = activePermissions.includes(permNo[0]);
    return status;
  }

  confirmMenu(requestPermissionTypes: any[]) {
    const [roles = [], permNo = 0] = requestPermissionTypes;
    const activeUser = localStorage.getItem(MainConfigure.LOGGED_USER);
    const userData: SavedUserModel = JSON.parse(activeUser || '');

    if (permNo == 0) {
      console.log(permNo);

      return true;
    }

    const hasAdmin = roles.includes(UserAccess.ADMIN);
    if (hasAdmin) {
      return this.confirmAdmin(permNo);
    }

    if (userData.userType != UserAccess.ADMIN) {
      return this.confirm(
        roles.filter((role: any) => role !== UserAccess.ADMIN)
      );
    }

    return true;
  }

  confirmSubMenu(requestPermissionTypes: any[][]): boolean {
    const activeUser = localStorage.getItem(MainConfigure.LOGGED_USER);
    const userData: SavedUserModel = JSON.parse(activeUser || '');

    for (const [roles = [], permNo = 0] of requestPermissionTypes) {
      if (permNo === 0) {
        return true;
      }

      const hasAdmin = roles.includes(UserAccess.ADMIN);
      if (hasAdmin) {
        if (this.confirmAdmin(permNo)) {
          return true;
        }
      } else {
        if (userData.userType !== UserAccess.ADMIN) {
          const filteredRoles = roles.filter(
            (role: any) => role !== UserAccess.ADMIN
          );
          if (this.confirm(filteredRoles)) {
            return true;
          }
        } else {
          return true;
        }
      }
    }

    return false; // If none of the permissions passed
  }
}
