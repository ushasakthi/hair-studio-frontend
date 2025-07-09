import { Component } from '@angular/core';
import { AuthenticationService } from '../../core/services/authentication/authentication.service';
import { SavedUserModel } from '../../core/models/user-management/user.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BarChartComponent } from '../../shared/widget/bar-chart/bar-chart.component';
import { AccessDirective } from '../../core/directives/access.directive';
import { UserAccess } from '../../core/enums/app-enums/user.enum';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, FormsModule, BarChartComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent {
  //status graph booking wise
  bookingStatusChartData: any = null;
  isBookingBarChartLoading: boolean = true;

  public UserAccessEnum = UserAccess;

  constructor(private authService: AuthenticationService) {}

  loggedUser() {
    const user: SavedUserModel = this.authService.loggedUser;
    return user;
  }

  ngOnInit() {
    this.getBookingStatusGraphDetails();
  }

  getBookingStatusGraphDetails() {
    this.bookingStatusChartData = {
      chart: {
        height: 280,
        type: 'bar',
        stacked: true,
        toolbar: { show: false },
        zoom: { enabled: true },
      },
      plotOptions: {
        bar: {
          horizontal: false,
          columnWidth: '15%',
          endingShape: 'rounded',
        },
      },
      dataLabels: { enabled: false },
      series: [
        {
          name: 'Confirmed',
          data: [0, 0, 0, 0, 0, 7, 6, 0, 0, 0, 0, 0],
        },
        {
          name: 'Cancelled',
          data: [0, 0, 0, 0, 0, 2, 3, 0, 0, 0, 0, 0],
        },
        {
          name: 'Completed',
          data: [0, 0, 0, 0, 0, 3, 0, 0, 0, 0, 0, 0],
        },
      ],
      xaxis: {
        categories: [
          'Jan',
          'Feb',
          'Mar',
          'Apr',
          'May',
          'Jun',
          'Jul',
          'Aug',
          'Sep',
          'Oct',
          'Nov',
          'Dec',
        ],
      },
      colors: ['#556ee6', '#f1b44c', '#34c38f'],
      legend: { position: 'bottom' },
      fill: { opacity: 1 },
    };

    this.isBookingBarChartLoading = false;
  }
}
