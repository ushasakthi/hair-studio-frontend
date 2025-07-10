import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ControlAction } from '../../../core/enums/shared/action.enum';
import { DetailButtonModel } from '../../../core/models/shared/detail-button.model';
import {
  HeaderItems,
  OpenType,
} from '../../../core/models/shared/page-title.model';
import { UserService } from '../../../core/services/app-services/user.service';
import { LoaderComponent } from '../../../shared/ui/common/loader/loader.component';
import { PageTitleComponent } from '../../../shared/ui/common/page-title/page-title.component';
import { CommonModule } from '@angular/common';
import { DetailOptionsComponent } from '../../../shared/ui/common/detail-options/detail-options.component';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { Behavior } from '../../../core/enums/shared/behavior.enum';
import { UserFormComponent } from '../user-form/user-form.component';
import { UserAccess, UserType } from '../../../core/enums/app-enums/user.enum';
import { SuccessMessage } from '../../../core/models/shared/success-message.service';
import { sMsg } from '../../../core/models/shared/success-response.model';
import { fPermissions } from '../../../core/enums/system/permissions.enum';
import { AccessDirective } from '../../../core/directives/access.directive';

@Component({
  selector: 'app-user-view',
  imports: [
    LoaderComponent,
    PageTitleComponent,
    CommonModule,
    DetailOptionsComponent,
    AccessDirective,
  ],
  providers: [BsModalService],
  templateUrl: './user-view.component.html',
  styleUrl: './user-view.component.scss',
})
export class UserViewComponent {
  public UserAccessEnum = UserAccess;
  public PermissionEnum = fPermissions;

  isLoading: boolean = false;
  currentId: string = '';
  selectedUser: any;

  modalRef?: BsModalRef;

  //!--> Page tiele data structure...................................................|
  headerItems: HeaderItems = {
    title: 'System User Details',
    button: {
      show: false,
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
        name: 'System Users',
        link: `/user-management/users/${UserType.ADMIN}`,
        active: false,
      },
      {
        name: 'Details',
        link: '',
        active: true,
      },
    ],
  };

  editPermission: any = [[UserAccess.ADMIN], fPermissions.EDIT_USER];

  constructor(
    private userService: UserService,
    private activeRoute: ActivatedRoute,
    private modalService: BsModalService,
    private successMessage: SuccessMessage
  ) {}

  ngOnInit() {
    this.getDetails();
  }

  getDetails() {
    this.isLoading = true;
    const id = this.activeRoute.snapshot.paramMap.get('id') || '';
    this.userService.getUser(id).subscribe({
      next: (res: any) => {
        this.isLoading = false;
        this.selectedUser = res;
      },
      error: (err: any) => {
        this.isLoading = false;
        this.isLoading = false;
      },
    });
  }

  handleAction(task: DetailButtonModel) {
    if (task.action === ControlAction.Edit) {
      this.open_EditUserPOPUP();
    }

    if (task.action === ControlAction.Manage) {
      this.userService.changeStatus(task.targetId).subscribe({
        next: (res: sMsg) => {
          this.successMessage.show(res.message);
          this.getDetails();
        },
        error: (err: any) => {
          console.log(err);
          this.isLoading = false;
        },
      });
    }
  }

  //!--> Open edit user popup.......................................................|
  open_EditUserPOPUP() {
    // Current ID

    this.modalRef = this.modalService.show(UserFormComponent, {
      initialState: {
        mode: Behavior.EDIT_MODE,
        targetID: this.selectedUser.id,
        data: this.selectedUser,
      },

      class: 'modal-lg modal-dialog-centered',
    });

    this.modalRef.content.closePopup.subscribe(() => {
      this.close_isOpenedPOPUPS();
    });

    this.modalRef.content.closePopupAndReload.subscribe(() => {
      this.close_isOpenPopupAndRELOAD();
    });
  }

  //!--> Close popups...............................................................|
  close_isOpenedPOPUPS() {
    this.modalRef?.hide();
  }

  close_isOpenPopupAndRELOAD() {
    this.modalRef?.hide();
    this.getDetails();
  }

  //!--> Give button permissions
  accessPermissions() {
    return {
      edit: [UserAccess.ADMIN],
      manage: [UserAccess.ADMIN],
      delete: [UserAccess.ADMIN],
    };
  }
}
