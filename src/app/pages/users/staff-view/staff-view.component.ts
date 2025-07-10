import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { ControlAction } from '../../../core/enums/shared/action.enum';
import { Behavior } from '../../../core/enums/shared/behavior.enum';
import { DetailButtonModel } from '../../../core/models/shared/detail-button.model';
import {
  HeaderItems,
  OpenType,
} from '../../../core/models/shared/page-title.model';
import { UserService } from '../../../core/services/app-services/user.service';
import { UserFormComponent } from '../user-form/user-form.component';
import { CommonModule } from '@angular/common';
import { DetailOptionsComponent } from '../../../shared/ui/common/detail-options/detail-options.component';
import { LoaderComponent } from '../../../shared/ui/common/loader/loader.component';
import { PageTitleComponent } from '../../../shared/ui/common/page-title/page-title.component';
import { sMsg } from '../../../core/models/shared/success-response.model';
import { SuccessMessage } from '../../../core/models/shared/success-message.service';
import { UserAccess, UserType } from '../../../core/enums/app-enums/user.enum';
import { StaffServicesComponent } from './staff-services/staff-services.component';
import { ServiceViewComponent } from '../../services/service-view/service-view.component';
import { AccessDirective } from '../../../core/directives/access.directive';
import { fPermissions } from '../../../core/enums/system/permissions.enum';

@Component({
  selector: 'app-staff-view',
  imports: [
    LoaderComponent,
    PageTitleComponent,
    CommonModule,
    DetailOptionsComponent,
    StaffServicesComponent,
    AccessDirective,
  ],
  providers: [BsModalService],
  templateUrl: './staff-view.component.html',
  styleUrl: './staff-view.component.scss',
})
export class StaffViewComponent {
  public UserAccessEnum = UserAccess;
  public PermissionEnum = fPermissions;

  isLoading: boolean = false;
  currentId: string = '';
  selectedUser: any;

  modalRef?: BsModalRef;
  editPermission: any = [[UserAccess.ADMIN], fPermissions.EDIT_STAFF];

  //!--> Page tiele data structure...................................................|
  headerItems: HeaderItems = {
    title: 'Staff Details',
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
        name: 'Staffs',
        link: `/user-management/users/${UserType.HAIR_DRESSER}`,
        active: false,
      },
      {
        name: 'Details',
        link: '',
        active: true,
      },
    ],
  };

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
}
