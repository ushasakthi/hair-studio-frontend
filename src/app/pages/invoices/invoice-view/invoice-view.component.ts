import { Component } from '@angular/core';
import { UserAccess } from '../../../core/enums/app-enums/user.enum';
import {
  HeaderItems,
  OpenType,
} from '../../../core/models/shared/page-title.model';
import { InvoiceStatus } from '../../../core/enums/app-enums/invoice.enum';
import { InvoiceService } from '../../../core/services/app-services/invoice.service';
import { ActivatedRoute } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { SuccessMessage } from '../../../core/models/shared/success-message.service';
import { CommonModule } from '@angular/common';
import { PageTitleComponent } from '../../../shared/ui/common/page-title/page-title.component';
import { LoaderComponent } from '../../../shared/ui/common/loader/loader.component';
import { sMsg } from '../../../core/models/shared/success-response.model';
import { AccessDirective } from '../../../core/directives/access.directive';
import { fPermissions } from '../../../core/enums/system/permissions.enum';

@Component({
  selector: 'app-invoice-view',
  imports: [CommonModule, PageTitleComponent, LoaderComponent, AccessDirective],
  templateUrl: './invoice-view.component.html',
  styleUrl: './invoice-view.component.scss',
})
export class InvoiceViewComponent {
  isLoading: boolean = false;
  currentId: string = '';
  invoice_details: any;
  invoiceItems: any = [];

  UserAccessEnum = UserAccess;
  PermissionEnum = fPermissions;

  //!--> Page tiele data structure...................................................|
  headerItems: HeaderItems = {
    title: 'Invoice',
    button: {
      show: false,
      action: OpenType.OPEN_NULL,
      name: '',
      target: '',
    },
    breadcrumb: [
      {
        name: 'Invoice',
        link: '/collection-management/invoices',
        active: false,
      },
      {
        name: 'Details',
        link: '',
        active: true,
      },
    ],
  };

  InvoiceStatusEnum = InvoiceStatus;
  statusUpdating: boolean = false;

  constructor(
    private invoiceService: InvoiceService,
    private successMessage: SuccessMessage,
    private toastr: ToastrService,
    private route: ActivatedRoute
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
    this.invoiceService.getInvoice(this.currentId).subscribe({
      next: (res: any) => {
        this.isLoading = false;
        this.invoice_details = res.invoice;
        this.invoiceItems = res.invoiceItems;
        this.headerItems.title = `Invoice Details of ${this.invoice_details.invCode}`;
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

  changeStatus(status: string) {
    this.statusUpdating = true;
    this.invoiceService.updateInvoiceStatus(this.currentId, status).subscribe({
      next: (data: sMsg) => {
        this.statusUpdating = false;
        this.successMessage.show(data.message);
        this.getDetails(this.currentId);
      },
      error: (err) => {},
    });
  }

  buttonDisabled(buttonName: string) {
    if (buttonName == InvoiceStatus.FINALIZED) {
      return [InvoiceStatus.CANCEL, InvoiceStatus.PENDING].includes(
        this.invoice_details.status
      );
    }
    return false;
  }

  printInvoice() {
    window.print();
  }
}
