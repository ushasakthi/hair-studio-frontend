import { Component, TemplateRef, ViewChild } from '@angular/core';
import {
  PaymentMethod,
  PaymentStatus,
} from '../../../core/enums/app-enums/payment.enum';
import { PaymentService } from '../../../core/services/app-services/payment.service';
import { ActivatedRoute } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { UserAccess } from '../../../core/enums/app-enums/user.enum';
import { fPermissions } from '../../../core/enums/system/permissions.enum';
import {
  HeaderItems,
  OpenType,
} from '../../../core/models/shared/page-title.model';
import { SuccessMessage } from '../../../core/models/shared/success-message.service';
import { sMsg } from '../../../core/models/shared/success-response.model';
import { CommonModule } from '@angular/common';
import { AccessDirective } from '../../../core/directives/access.directive';
import { LoaderComponent } from '../../../shared/ui/common/loader/loader.component';
import { PageTitleComponent } from '../../../shared/ui/common/page-title/page-title.component';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { DropDownModel } from '../../../core/models/shared/dropdown.model';
import { ModalComponent } from '../../../shared/ui/common/modal/modal.component';
import { DropdownComponent } from '../../../shared/ui/inputs/dropdown/dropdown.component';
import { InputFieldComponent } from '../../../shared/ui/inputs/input-field/input-field.component';

@Component({
  selector: 'app-payment-view',
  imports: [
    CommonModule,
    PageTitleComponent,
    LoaderComponent,
    AccessDirective,
    DropdownComponent,
    InputFieldComponent,
  ],
  providers: [BsModalService],
  templateUrl: './payment-view.component.html',
  styleUrl: './payment-view.component.scss',
})
export class PaymentViewComponent {
  isLoading: boolean = false;
  currentId: string = '';
  payment_details: any;
  paymentInvoices: any = [];

  UserAccessEnum = UserAccess;
  PermissionEnum = fPermissions;

  //!--> Page tiele data structure...................................................|
  headerItems: HeaderItems = {
    title: 'Payment',
    button: {
      show: false,
      action: OpenType.OPEN_NULL,
      name: '',
      target: '',
    },
    breadcrumb: [
      {
        name: 'Payment',
        link: '/collection-management/payments',
        active: false,
      },
      {
        name: 'Details',
        link: '',
        active: true,
      },
    ],
  };

  PaymentStatusEnum = PaymentStatus;
  statusUpdating: boolean = false;

  modalRef?: BsModalRef;
  @ViewChild('receiveModal') receiveModal?: TemplateRef<any>;

  receiveForm: FormGroup = new FormGroup({
    method: new FormControl(null, [Validators.required]),
    extref: new FormControl(null),
    receivedAmount: new FormControl(null, [
      Validators.required,
      Validators.minLength(0),
    ]),
  });

  paymentMethods: DropDownModel[] = [
    { _id: PaymentMethod.CASH, name: PaymentMethod.CASH },
    { _id: PaymentMethod.CARD, name: PaymentMethod.CARD },
    { _id: PaymentMethod.BANKTRANSFER, name: PaymentMethod.BANKTRANSFER },
  ];

  constructor(
    private paymentService: PaymentService,
    private successMessage: SuccessMessage,
    private toastr: ToastrService,
    private route: ActivatedRoute,
    private modalService: BsModalService
  ) {}

  ngOnInit() {
    this.route.params.subscribe((params) => {
      const id = params['id']; // or whatever your param is called
      this.getDetails(id);
    });
  }

  getDetails(id: any) {
    this.isLoading = true;
    this.currentId = id;
    this.paymentService.getPayment(this.currentId).subscribe({
      next: (res: any) => {
        this.isLoading = false;
        this.payment_details = res.payment;
        this.paymentInvoices = res.paymentInvoices;
        this.headerItems.title = `Payment Details of ${this.payment_details.txnCode}`;
      },
      error: (err: any) => {
        this.toastr.warning(err, 'ERROR !!', {
          positionClass: 'toast-top-right',
          closeButton: true,
        });
        this.isLoading = false;
      },
    });
  }

  open_PaymentReceive() {
    this.receiveForm.reset();

    const initialState = {
      title: `Receive Payment Rs.${this.payment_details.dueAmount.toFixed(
        2
      )} of ${this.payment_details.txnCode}`,
      modalContent: this.receiveModal,
      isSaveButtonVisible: true,
      formInstance: this.receiveForm,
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
      this.statusUpdating = true;
      if (this.receiveForm.invalid) {
        this.toastr.error('Please fill the details correctly', 'Error');
        return;
      }

      if (
        this.payment_details.dueAmount >
        this.receiveForm.get('receivedAmount')?.value
      ) {
        this.toastr.error('Received Amount cannot be less thn due', 'Error');
        return;
      }

      if (
        this.payment_details.dueAmount <
        this.receiveForm.get('receivedAmount')?.value
      ) {
        this.toastr.error('Received Amount cannot be higher thn due', 'Error');
        return;
      }

      const formValue: any = {
        ...formData,
      };

      this.paymentService
        .updatePaymentStatus(this.currentId, PaymentStatus.RECEIVED, formValue)
        .subscribe({
          next: (data: sMsg) => {
            this.statusUpdating = false;
            this.successMessage.show(data.message);
            this.modalService.hide();
            this.getDetails(this.currentId);
          },
          error: (err) => {
            this.statusUpdating = false;
          },
        });

      this.statusUpdating = false;
    });
  }

  changeStatus(status: string) {
    this.statusUpdating = true;
    this.paymentService
      .updatePaymentStatus(this.currentId, status, {})
      .subscribe({
        next: (data: sMsg) => {
          this.statusUpdating = false;
          this.successMessage.show(data.message);
          this.getDetails(this.currentId);
        },
        error: (err) => {},
      });
  }

  buttonDisabled(buttonName: string) {
    if (buttonName == PaymentStatus.RECEIVED) {
      return [PaymentStatus.CANCEL, PaymentStatus.PENDING].includes(
        this.payment_details.status
      );
    }
    return false;
  }

  printPayment() {
    window.print();
  }
}
