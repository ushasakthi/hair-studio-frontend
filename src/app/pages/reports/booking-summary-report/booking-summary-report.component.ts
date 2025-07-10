import { Component } from '@angular/core';
import {
  HeaderItems,
  OpenType,
} from '../../../core/models/shared/page-title.model';
import { Behavior } from '../../../core/enums/shared/behavior.enum';
import { SavedUserModel } from '../../../core/models/user-management/user.model';
import { CommonModule } from '@angular/common';
import { LoaderComponent } from '../../../shared/ui/common/loader/loader.component';
import { PageTitleComponent } from '../../../shared/ui/common/page-title/page-title.component';
import { BookingStatus } from '../../../core/enums/app-enums/booking.enum';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import moment from 'moment';
import { ReportsService } from '../../../core/services/app-services/reports.service';
import { DatePickerComponent } from '../../../shared/ui/inputs/date-picker/date-picker.component';
import { BarChartComponent } from '../../../shared/widget/bar-chart/bar-chart.component';

@Component({
  selector: 'app-booking-summary-report',
  imports: [
    CommonModule,
    PageTitleComponent,
    LoaderComponent,
    DatePickerComponent,
    BarChartComponent,
  ],
  templateUrl: './booking-summary-report.component.html',
  styleUrl: './booking-summary-report.component.scss',
})
export class BookingSummaryReportComponent {
  isLoading: boolean = false;
  loggedUser: SavedUserModel = {} as SavedUserModel;

  BookingStatusEnum = BookingStatus;

  //!--> Page tiele data structure...................................................|
  headerItems: HeaderItems = {
    title: 'Booking Summary Report',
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
        name: 'Booking Summary Report',
        link: '',
        active: true,
      },
    ],
  };

  isSubmitting: boolean = false;
  reportData: any = [];

  ChartData: any = null;
  isChartLoading: boolean = false;

  reportForm: FormGroup = new FormGroup({
    startDate: new FormControl(moment().startOf('month').format('YYYY/MM/DD'), [
      Validators.required,
    ]),
    endDate: new FormControl(moment().endOf('month').format('YYYY/MM/DD'), [
      Validators.required,
    ]),
  });

  constructor(private reportService: ReportsService) {}

  ngOnInit(): void {
    this.getBookingSummary();
    this.getGraphDetails();
  }

  getBookingSummary() {
    this.isSubmitting = true;
    const filterValue: any = {
      startDate: moment(this.reportForm.value.startDate).format('YYYY-MM-DD'),
      endDate: moment(this.reportForm.value.endDate).format('YYYY-MM-DD'),
    };
    this.reportService.bookingSummaryReport(filterValue).subscribe({
      next: (res: any) => {
        this.reportData = res.formattedReport;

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
    this.reportService.bookingSummayGraph(filterValue).subscribe({
      next: (res: any) => {
        console.log(res.result.map((data: any) => data.status));
        this.isChartLoading = false;

        this.ChartData = {
          series: res.result.map((data: any) => data.count),

          chart: {
            height: 260,
            type: 'pie',
            toolbar: {
              show: true,
            },
          },
          labels: res.result.map((data: any) => data.status),
          colors: [
            '#34c38f',
            '#556de6',
            '#f1b44c',
            '#50a6f1',
            '#f46a6a',
            '#9b59b6',
          ],
          legend: {
            show: true,
            fontSize: '12px',
            position: 'bottom',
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
          dataLabels: {
            enabled: false,
          },
        };
      },
      error: (err) => {
        this.isChartLoading = false;
      },
    });
  }

  onStartDateChange(date: any) {
    this.getBookingSummary();
    this.getGraphDetails();
  }

  onEndDateChange(date: any) {
    this.getBookingSummary();
    this.getGraphDetails();
  }

  printReport(): void {
    window.print();
  }
}
