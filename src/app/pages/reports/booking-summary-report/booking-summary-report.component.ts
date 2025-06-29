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
import { BasicPieChartService } from './basic-pie-chart.service';

@Component({
  selector: 'app-booking-summary-report',
  imports: [CommonModule, PageTitleComponent, LoaderComponent],
  templateUrl: './booking-summary-report.component.html',
  styleUrl: './booking-summary-report.component.scss',
})
export class BookingSummaryReportComponent {
  isLoading: boolean = false;
  loggedUser: SavedUserModel = {} as SavedUserModel;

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

  constructor(private basicPieChartService: BasicPieChartService) {}

  ngOnInit(): void {
    this.basicPieChartService.loadChart();
  }

  printReport(): void {
    window.print();
  }
}
