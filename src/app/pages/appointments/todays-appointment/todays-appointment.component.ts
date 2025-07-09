import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { BookingService } from '../../../core/services/app-services/booking.service';
import { CommonModule } from '@angular/common';
import moment from 'moment';
import { BookingStatus } from '../../../core/enums/app-enums/booking.enum';
import { RouterLink } from '@angular/router';
import { UserAccess } from '../../../core/enums/app-enums/user.enum';
import { fPermissions } from '../../../core/enums/system/permissions.enum';
import { AccessDirective } from '../../../core/directives/access.directive';

@Component({
  selector: 'app-todays-appointment',
  imports: [CommonModule, RouterLink, AccessDirective],
  templateUrl: './todays-appointment.component.html',
  styleUrl: './todays-appointment.component.scss',
})
export class TodaysAppointmentComponent implements OnChanges {
  @Input() selectedDate?: string;
  @Input() appointmentLists? = [];
  @Input() isListLoading: boolean = false;

  UserAccessEnum = UserAccess;
  PermissionEnum = fPermissions;

  cardTitle: string = "Today's Appointments";

  public BookingStatusEnum = BookingStatus;

  constructor() {}

  ngOnInit() {}

  ngOnChanges(changes: SimpleChanges) {
    const today = moment();

    if (changes['selectedDate']) {
      const isToday = moment(this.selectedDate).isSame(today, 'day');
      if (isToday) {
        this.cardTitle = "Today's Appointments";
      } else {
        this.cardTitle = `${moment(this.selectedDate).format(
          'YYYY-MM-DD'
        )}'s Appointments`;
      }
    }
  }
}
