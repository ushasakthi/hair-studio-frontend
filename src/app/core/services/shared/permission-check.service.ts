import { Injectable } from '@angular/core';
import { MainConfigure } from '../../enums/system/main-configuration';
import { SavedUserModel } from '../../models/user-management/user.model';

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
}
