import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Behavior } from '../../../core/enums/shared/behavior.enum';
import {
  HeaderItems,
  OpenType,
} from '../../../core/models/shared/page-title.model';
import { SavedUserModel } from '../../../core/models/user-management/user.model';
import { LoaderComponent } from '../../../shared/ui/common/loader/loader.component';
import { PageTitleComponent } from '../../../shared/ui/common/page-title/page-title.component';
import { ReportsService } from '../../../core/services/app-services/reports.service';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import moment from 'moment';
import { DatePickerComponent } from '../../../shared/ui/inputs/date-picker/date-picker.component';
import { BarChartComponent } from '../../../shared/widget/bar-chart/bar-chart.component';
import { PaymentStatus } from '../../../core/enums/app-enums/payment.enum';

@Component({
  selector: 'app-payment-collection-report',
  imports: [
    CommonModule,
    PageTitleComponent,
    LoaderComponent,
    DatePickerComponent,
    BarChartComponent,
  ],
  templateUrl: './payment-collection-report.component.html',
  styleUrl: './payment-collection-report.component.scss',
})
export class PaymentCollectionReportComponent {
  isLoading: boolean = false;
  loggedUser: SavedUserModel = {} as SavedUserModel;

  PaymentStatusEnum = PaymentStatus;

  //!--> Page tiele data structure...................................................|
  headerItems: HeaderItems = {
    title: 'Payment Collection Report',
    button: {
      show: false,
      action: OpenType.OPEN_NULL,
      name: 'Create Service',
      target: Behavior.CREATE_MODE,
    },
    breadcrumb: [
      {
        name: 'Reports',
        link: '',
        active: false,
      },
      {
        name: 'Payment Collection Report',
        link: '',
        active: true,
      },
    ],
  };

  isSubmitting: boolean = false;

  reportData: any = [];
  invoiceDue: any = 0;
  paidAmount: any = 0;

  paymentChartData: any = null;
  isChartLoading: boolean = false;

  reportForm: FormGroup = new FormGroup({
    startDate: new FormControl(moment().startOf('month').format('YYYY-MM-DD'), [
      Validators.required,
    ]),
    endDate: new FormControl(moment().endOf('month').format('YYYY-MM-DD'), [
      Validators.required,
    ]),
  });

  constructor(private reportService: ReportsService) {}

  ngOnInit(): void {
    this.reportForm.patchValue({
      startDate: moment().startOf('month').format('YYYY/MM/DD'),
    });
    this.reportForm.patchValue({
      endDate: moment().endOf('month').format('YYYY/MM/DD'),
    });

    this.getPaymentCollections();
    this.getGraphDetails();
  }

  getPaymentCollections() {
    this.isSubmitting = true;
    const filterValue: any = {
      startDate: moment(this.reportForm.value.startDate).format('YYYY-MM-DD'),
      endDate: moment(this.reportForm.value.endDate).format('YYYY-MM-DD'),
    };
    this.reportService.paymentCollectionReport(filterValue).subscribe({
      next: (res: any) => {
        this.reportData = res.formattedReport;
        this.invoiceDue = res.invoiceDue;
        this.paidAmount = res.paidAmount;

        this.isSubmitting = false;
      },
      error: (err) => {
        this.isSubmitting = false;
      },
    });
  }

  getGraphDetails() {
    this.isChartLoading = true;
    const filterValue: any = {
      startDate: moment(this.reportForm.value.startDate).format('YYYY-MM-DD'),
      endDate: moment(this.reportForm.value.endDate).format('YYYY-MM-DD'),
    };
    this.reportService.paymentCollectionGraph(filterValue).subscribe({
      next: (res: any) => {
        this.isChartLoading = false;

        this.paymentChartData = {
          series: [
            {
              name: 'services',
              data: res.result.map((data: any) => data.totalPaidAmount),
            },
          ],
          chart: {
            height: 250,
            type: 'bar',
            events: {
              click: function (chart: any, w: any, e: any) {
                // console.log(chart, w, e)
              },
            },
            toolbar: {
              show: true,
            },
          },
          colors: ['#605DFF', '#796df6', '#00cae3', '#ffb264'],
          plotOptions: {
            bar: {
              columnWidth: '10%',
              distributed: true,
            },
          },
          dataLabels: {
            enabled: false,
          },
          legend: {
            show: false,
            position: 'top',
            fontSize: '12px',
            horizontalAlign: 'center',
            itemMargin: {
              horizontal: 8,
              vertical: 0,
            },
            labels: {
              colors: '#64748B',
            },
            markers: {
              size: 7,
              offsetX: -2,
              offsetY: -0.5,
              shape: 'diamond',
            },
          },
          grid: {
            show: true,
            borderColor: '#ECEEF2',
          },
          xaxis: {
            categories: res.result.map((data: any) => data.serviceName),
            labels: {
              show: true,
              style: {
                colors: ['#605DFF', '#796df6', '#00cae3', '#ffb264'],
                fontSize: '12px',
              },
            },
            axisTicks: {
              show: false,
              color: '#ECEEF2',
            },
            axisBorder: {
              show: false,
              color: '#ECEEF2',
            },
          },
          yaxis: {
            labels: {
              show: true,
              style: {
                colors: '#64748B',
                fontSize: '12px',
              },
            },
            axisBorder: {
              show: false,
              color: '#ECEEF2',
            },
            axisTicks: {
              show: false,
              color: '#ECEEF2',
            },
          },
        };
      },
      error: (err) => {
        this.isChartLoading = false;
      },
    });
  }

  onStartDateChange(date: any) {
    this.getPaymentCollections();
    this.getGraphDetails();
  }

  onEndDateChange(date: any) {
    this.getPaymentCollections();
    this.getGraphDetails();
  }

  printReport(): void {
    window.print();
  }
}
