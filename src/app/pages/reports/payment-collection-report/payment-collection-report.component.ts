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
import { DistributedColumnChartService } from './distributed-column-chart.service';

@Component({
  selector: 'app-payment-collection-report',
  imports: [CommonModule, PageTitleComponent, LoaderComponent],
  templateUrl: './payment-collection-report.component.html',
  styleUrl: './payment-collection-report.component.scss',
})
export class PaymentCollectionReportComponent {
  isLoading: boolean = false;
  loggedUser: SavedUserModel = {} as SavedUserModel;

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

  constructor(
    private distributedColumnChartService: DistributedColumnChartService
  ) {}

  ngOnInit(): void {
    this.distributedColumnChartService.loadChart();
  }

  printReport(): void {
    window.print();
  }
}
