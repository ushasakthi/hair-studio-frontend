import { Component } from '@angular/core';
import { SavedUserModel } from '../../../core/models/user-management/user.model';
import { UserAccess } from '../../../core/enums/app-enums/user.enum';
import {
  HeaderItems,
  OpenType,
} from '../../../core/models/shared/page-title.model';
import { Router } from 'express';
import { UserService } from '../../../core/services/app-services/user.service';
import { AuthenticationService } from '../../../core/services/authentication/authentication.service';
import { CommonModule } from '@angular/common';
import { LoaderComponent } from '../../../shared/ui/common/loader/loader.component';
import { PageTitleComponent } from '../../../shared/ui/common/page-title/page-title.component';
import { GetPermissionModel } from '../../../core/models/user-management/get-permission.model';
import { PermissionService } from '../../../core/services/app-services/permission.service';
import { ActivatedRoute } from '@angular/router';
import { SuccessMessage } from '../../../core/models/shared/success-message.service';
import { fPermissions } from '../../../core/enums/system/permissions.enum';
import { AccessDirective } from '../../../core/directives/access.directive';

@Component({
  selector: 'app-view-role',
  imports: [CommonModule, LoaderComponent, PageTitleComponent, AccessDirective],
  templateUrl: './view-role.component.html',
  styleUrl: './view-role.component.scss',
})
export class ViewRoleComponent {
  UserAccessEnum = UserAccess;
  PermissionEnum = fPermissions;

  loggedUser: SavedUserModel = {} as SavedUserModel;
  isLoading: boolean = false;
  currentId: string = '';

  //!--> Page tiele data structure...................................................|
  headerItems: HeaderItems = {
    title: 'User Roles Details',
    button: {
      show: false,
      permission: [UserAccess.ADMIN],
      action: OpenType.OPEN_NULL,
      name: '',
      target: '',
    },
    breadcrumb: [
      {
        name: 'User management',
        link: '',
        active: false,
      },
      {
        name: 'User Role',
        link: '/user-management/roles',
        active: false,
      },
      {
        name: 'Details',
        link: '',
        active: true,
      },
    ],
  };

  permissions: GetPermissionModel[] = [];
  activePermissions: string[] = [];
  isSaving: boolean = false;

  constructor(
    private authService: AuthenticationService,
    private permissionService: PermissionService,
    private route: ActivatedRoute,
    private successMessage: SuccessMessage
  ) {}

  ngOnInit() {
    this.isLoading = true;
    this.loggedUser = this.authService.loggedUser;

    this.route.params.subscribe((params) => {
      const id = params['id']; // or whatever your param is called
      this.getRolePermissions(id);
      this.getPermissions();
    });
  }

  getRolePermissions(id: string) {
    this.currentId = id;
    this.activePermissions = [];
    this.isLoading = true;
    this.permissionService.getRolePermissions(this.currentId).subscribe({
      next: (res: any) => {
        this.headerItems.title = `Role Details of ${res.data.roleName}`;
        this.activePermissions = res.permission;
        this.isLoading = false;
      },
      error: (err) => {
        console.log(err);
        this.isLoading = false;
      },
    });
  }

  //!--> Get permission list........................................................|
  getPermissions() {
    this.isLoading = true;
    this.permissionService.getSystemPermissions().subscribe({
      next: (res: GetPermissionModel[]) => {
        this.permissions = res;
        this.isLoading = false;
      },
      error: (err) => {
        console.log(err);
        this.isLoading = false;
      },
    });
  }

  selectAll() {
    const activatedPermissions = this.permissions.map((permId) => {
      const hasPermission = this.activePermissions.some(
        (permission) => permission === permId._id
      );

      if (!hasPermission) {
        this.activePermissions.push(permId._id);
      }
    });
  }

  //Active-deactive toggler finder
  findCheck(permissionId: string) {
    return this.activePermissions.some(
      (permission) => permission === permissionId
    );
  }

  toggleSwitch(permissionId: string) {
    const hasPermission = this.activePermissions.some(
      (permission) => permission === permissionId
    );

    if (!hasPermission) {
      this.activePermissions.push(permissionId);
    } else {
      const index = this.activePermissions.indexOf(permissionId);
      this.activePermissions.splice(index, 1);
    }
  }

  //!--> Save data..................................................................|
  assignPermissions() {
    this.isSaving = true;
    this.permissionService
      .managePermissions(this.currentId, {
        permissions: this.activePermissions,
      })
      .subscribe({
        next: (res: any) => {
          this.activePermissions = res;
          this.isSaving = false;
          this.successMessage.show('Permissions updated successfully!');
        },
        error: (err) => {
          console.log(err);
          this.isSaving = false;
        },
      });
  }

  //!--> Reset data.................................................................|
  resetPermissions() {
    this.getRolePermissions(this.currentId);
  }
}
