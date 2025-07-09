import { Component, Input, TemplateRef, ViewChild } from '@angular/core';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { SuccessMessage } from '../../../../core/models/shared/success-message.service';
import { ServiceUsersService } from '../../../../core/services/app-services/service-users.service';
import { CommonModule } from '@angular/common';
import { ControlAction } from '../../../../core/enums/shared/action.enum';
import { sMsg } from '../../../../core/models/shared/success-response.model';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ModalComponent } from '../../../../shared/ui/common/modal/modal.component';
import { DropDownModel } from '../../../../core/models/shared/dropdown.model';
import { ServicesService } from '../../../../core/services/app-services/services.service';
import { MultiselectComponent } from '../../../../shared/ui/inputs/multiselect/multiselect.component';
import { ToastrService } from 'ngx-toastr';
import { CreateServiceUserModel } from '../../../../core/models/service-management/service-user.model';
import { fPermissions } from '../../../../core/enums/system/permissions.enum';
import { UserAccess } from '../../../../core/enums/app-enums/user.enum';
import { AccessDirective } from '../../../../core/directives/access.directive';

@Component({
  selector: 'app-staff-services',
  imports: [CommonModule, MultiselectComponent, AccessDirective],
  providers: [BsModalService],
  templateUrl: './staff-services.component.html',
  styleUrl: './staff-services.component.scss',
})
export class StaffServicesComponent {
  UserAccessEnum = UserAccess;
  PermissionEnum = fPermissions;

  isLoading: boolean = false;

  @Input() selectedStaff: any = null;
  services: any = [];
  modalRef?: BsModalRef;

  @ViewChild('serviceUserModal') serviceUsersModal?: TemplateRef<any>;

  serviceUserForm: FormGroup = new FormGroup({
    serviceId: new FormControl([], [Validators.required]),
  });

  activeServices: DropDownModel[] = [];
  isSubmit: boolean = false;

  constructor(
    private serviceUsersService: ServiceUsersService,
    private modalService: BsModalService,
    private successMessage: SuccessMessage,
    private servicesService: ServicesService,
    private toastr: ToastrService
  ) {}

  ngOnInit() {
    this.getDetails();
    this.getActiveServices();
  }

  getDetails() {
    this.isLoading = true;
    this.serviceUsersService
      .getstaffServices(this.selectedStaff._id)
      .subscribe({
        next: (res: any) => {
          this.isLoading = false;
          this.services = res;
        },
        error: (err: any) => {
          this.isLoading = false;
          this.isLoading = false;
        },
      });
  }

  getActiveServices() {
    this.servicesService.getAllServiceDropdown().subscribe({
      next: (res) => {
        this.activeServices = res;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  handleAction(targetId: string, action: string) {
    if (action === ControlAction.Add) {
      this.openServiceUserModal();
    }
    if (action === ControlAction.Manage) {
      this.serviceUsersService.changeStatus(targetId).subscribe({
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

    if (action === ControlAction.Delete) {
      this.serviceUsersService.deleteStaffService(targetId).subscribe({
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

  // service user modal
  openServiceUserModal() {
    const initialState = {
      title: 'Add Service to Staff',
      modalContent: this.serviceUsersModal,
      isSaveButtonVisible: true,
      formInstance: this.serviceUserForm,
    };
    const config = {
      class: 'modal-md modal-dialog-centered',
    };

    this.modalRef = this.modalService.show(ModalComponent, {
      initialState,
      ...config,
    });
    this.modalRef.content.modalRef = this.modalRef;

    this.modalRef.content.onSave.subscribe((formData: any) => {
      this.isSubmit = true;
      // this.modalRef.content.isSaving = true;
      if (this.serviceUserForm.invalid) {
        this.toastr.error('Please fill the details correctly', 'Error');
        return;
      }

      const formValue: CreateServiceUserModel = {
        ...formData,
        staffId: this.selectedStaff._id,
      };

      this.serviceUsersService.addServiceUser(formValue).subscribe({
        next: (data: sMsg) => {
          this.isSubmit = false;
          this.successMessage.show(data.message);
          this.modalService.hide();
          this.getDetails();
        },
        error: (err) => {
          this.isSubmit = false;
        },
      });

      this.isSubmit = false;
    });
  }
}
