import { Component } from '@angular/core';
import { AuthenticationService } from '../../core/services/authentication/authentication.service';
import { SavedUserModel } from '../../core/models/user-management/user.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BarChartComponent } from '../../shared/widget/bar-chart/bar-chart.component';
import { AccessDirective } from '../../core/directives/access.directive';
import { UserAccess, UserType } from '../../core/enums/app-enums/user.enum';
import { DashboardService } from '../../core/services/app-services/dashboard.service';
import { NgScrollbarModule } from 'ngx-scrollbar';
import { BookingService } from '../../core/services/app-services/booking.service';
import moment from 'moment';
import { BookingStatus } from '../../core/enums/app-enums/booking.enum';

@Component({
  selector: 'app-dashboard',
  imports: [
    CommonModule,
    FormsModule,
    BarChartComponent,
    AccessDirective,
    NgScrollbarModule,
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent {
  loggedUser: SavedUserModel = {} as SavedUserModel;

  //status graph booking wise
  bookingStatusChartData: any = null;
  isBookingBarChartLoading: boolean = true;

  public UserAccessEnum = UserAccess;

  counters: any;

  staffBookingChartData: any = null;

  isLoading: boolean = false;
  appointmentLists: any = [];
  public BookingStatusEnum = BookingStatus;

  constructor(
    private authService: AuthenticationService,
    private dashboardService: DashboardService,
    private bookingService: BookingService
  ) {}

  ngOnInit() {
    this.loggedUser = this.authService.loggedUser;

    if (this.loggedUser.userType == UserType.ADMIN) {
      this.getBookingStatusGraphDetails();
      this.getCounters();
    }
    if (
      this.loggedUser.userType == UserType.HAIR_DRESSER ||
      this.loggedUser.userType == UserType.CUSTOMER
    ) {
      this.getStaffGraph();
      this.getAppointmentLists();
    }
  }

  greeting(): string {
    const hour = new Date().getHours();
    if (hour < 12) {
      return 'Good Morning';
    } else if (hour < 18) {
      return 'Good Afternoon';
    } else {
      return 'Good Evening';
    }
  }

  getCounters() {
    this.dashboardService.getDashboardCounters().subscribe({
      next: (res) => {
        this.counters = res;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  getBookingStatusGraphDetails() {
    this.isBookingBarChartLoading = true;

    this.dashboardService.getBookingByStatus().subscribe({
      next: (res) => {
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
              data: res.confirmed,
            },
            {
              name: 'Cancelled',
              data: res.cancelled,
            },
            {
              name: 'Completed',
              data: res.completed,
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
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  getAppointmentLists() {
    this.isLoading = true;
    this.bookingService
      .getDateWiseBooking(
        this.loggedUser.userType,
        moment(new Date()).format('YYYY-MM-DD') || ''
      )
      .subscribe({
        next: (res: any) => {
          this.appointmentLists = res;
          this.isLoading = false;
        },
        error: (err: any) => {
          console.log(err);
          this.isLoading = false;
        },
      });
  }

  getStaffGraph() {
    this.isBookingBarChartLoading = true;

    this.dashboardService.getStaffBookingGraph().subscribe({
      next: (res) => {
        this.staffBookingChartData = {
          series: [
            {
              name: 'Bookings',
              data: res.weekBookings,
            },
          ],
          chart: {
            height: 280,
            type: 'line',
            zoom: {
              enabled: false,
            },
            toolbar: {
              show: true,
            },
          },
          dataLabels: {
            enabled: false,
          },
          colors: ['#605DFF'],
          stroke: {
            curve: 'straight',
          },
          grid: {
            show: true,
            borderColor: '#ECEEF2',
          },
          xaxis: {
            categories: res.weekDays,
            axisTicks: {
              show: false,
              color: '#ECEEF2',
            },
            axisBorder: {
              show: false,
              color: '#ECEEF2',
            },
            labels: {
              show: true,
              style: {
                colors: '#8695AA',
                fontSize: '12px',
              },
            },
          },
          yaxis: {
            tickAmount: 5,
            min: 0,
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
          legend: {
            show: true,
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
        };
        this.isBookingBarChartLoading = false;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
