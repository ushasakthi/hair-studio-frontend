import { Component, EventEmitter, Input, Output } from '@angular/core';
import {
  CreateServiceModel,
  EditServiceModel,
  GetServiceModel,
} from '../../../core/models/service-management/service.model';
import {
  FormGroup,
  FormControl,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import moment from 'moment';
import { ToastrService } from 'ngx-toastr';
import { Behavior } from '../../../core/enums/shared/behavior.enum';
import { SuccessMessage } from '../../../core/models/shared/success-message.service';
import { sMsg } from '../../../core/models/shared/success-response.model';
import { ServicesService } from '../../../core/services/app-services/services.service';
import { LoaderComponent } from '../../../shared/ui/common/loader/loader.component';
import { PopupTitleComponent } from '../../../shared/ui/common/popup-title/popup-title.component';
import { InputFieldComponent } from '../../../shared/ui/inputs/input-field/input-field.component';
import { SubmitButtonComponent } from '../../../shared/ui/common/submit-button/submit-button.component';

@Component({
  selector: 'app-service-form',
  imports: [
    LoaderComponent,
    PopupTitleComponent,
    ReactiveFormsModule,
    InputFieldComponent,
    SubmitButtonComponent,
  ],
  templateUrl: './service-form.component.html',
  styleUrl: './service-form.component.scss',
})
export class ServiceFormComponent {
  @Input() mode?: Behavior;
  @Input() targetID?: string;
  @Input() data: GetServiceModel = {} as GetServiceModel;

  @Output() closePopup = new EventEmitter<any>();
  @Output() closePopupAndReload = new EventEmitter<any>();

  public isSubmitting: boolean = false;
  isLoading: boolean = false;
  edit: boolean = false;
  popUpTitle: string = '';

  currentDate = moment().startOf('day').format('YYYY-MM-DD');

  serviceForm: FormGroup = new FormGroup({
    serviceName: new FormControl('', [
      Validators.required,
      Validators.pattern('^[a-zA-Z0-9/ ]+$'),
      Validators.minLength(3),
      Validators.maxLength(100),
    ]),
    servicePrice: new FormControl('', [
      Validators.required,
      Validators.minLength(0),
      Validators.maxLength(50),
    ]),
  });

  constructor(
    public toastr: ToastrService,
    private successMessage: SuccessMessage,
    private servicesService: ServicesService
  ) {}

  //!-->
  ngOnInit() {
    if (this.mode === Behavior.EDIT_MODE) {
      this.patchValues();
      this.edit = true;
    }
  }
  //! Getter methods to access form controls easily from the template
  get serviceDetails() {
    return this.serviceForm.controls;
  }

  closeModal() {
    this.closePopup.emit();
  }

  closeModelAndReload() {
    this.closePopupAndReload.emit();
  }

  //!--> Patch values....................................................|
  patchValues() {
    const selectedService: EditServiceModel = {
      serviceName: this.data.serviceName,
      servicePrice: this.data.servicePrice,
    };

    this.serviceForm.patchValue(selectedService);
  }

  //!--> Submit form data.........................................................|
  onSubmit() {
    this.isSubmitting = true;

    // Show error when form is invalid
    if (this.serviceForm.invalid) {
      this.toastr.error('Please fill the details correctly.');
      return;
    }

    if (this.mode === Behavior.CREATE_MODE) {
      const formValue: CreateServiceModel = {
        ...this.serviceForm.value,
      };

      this.servicesService.createNewService(formValue).subscribe({
        next: (data: sMsg) => {
          this.isSubmitting = false;
          this.successMessage.show(data.message);
          this.closeModelAndReload();
        },
        error: (err) => {
          this.isSubmitting = false;
        },
      });
    } else if (this.mode === Behavior.EDIT_MODE) {
      const formValue: EditServiceModel = {
        ...this.serviceForm.value,
      };

      this.servicesService.updateService(this.data.id, formValue).subscribe({
        next: (data: sMsg) => {
          this.isSubmitting = false;
          this.successMessage.show(data.message);
          this.closeModelAndReload();
        },
        error: (err) => {
          this.isSubmitting = false;
        },
      });
    }
  }

  //!--> Reset form........................................................|
  resetFields() {
    this.serviceForm.reset({
      serviceName: null,
      servicePrice: null,
    });
  }
}
