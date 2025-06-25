import { Component } from '@angular/core';
import { BookingService } from '../../../core/services/app-services/booking.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-todays-appointment',
  imports: [CommonModule],
  templateUrl: './todays-appointment.component.html',
  styleUrl: './todays-appointment.component.scss',
})
export class TodaysAppointmentComponent {
  appointmentLists: any = [];

  constructor(private bookingService: BookingService) {}

  ngOnInit() {
    this.getTodayAppointmentList();

    this.appointmentLists = [
      {
        slotFromTime: '9.00 AM',
        serviceName: 'Hair cut',
        staffName: 'Staff 1',
        clientName: 'Customer 2',
      },
      {
        slotFromTime: '9.00 AM',
        serviceName: 'Facial Treatment',
        staffName: 'Staff 2',
        clientName: 'Customer 1',
      },
      {
        slotFromTime: '10.00 AM',
        serviceName: 'Guest Look Makeup',
        staffName: 'Staff 2',
        clientName: 'Customer 3',
      },
      {
        slotFromTime: '11.00 AM',
        serviceName: 'Manicure',
        staffName: 'Staff 1',
        clientName: 'Customer 5',
      },
      {
        slotFromTime: '12.00 AM',
        serviceName: 'Hair cut',
        staffName: 'Staff 2',
        clientName: 'Customer 6',
      },
      {
        slotFromTime: '13.00 AM',
        serviceName: 'Pedicure',
        staffName: 'Staff 1',
        clientName: 'Customer 8',
      },
      {
        slotFromTime: '14.00 AM',
        serviceName: 'Hair cut',
        staffName: 'Staff 1',
        clientName: 'Customer 11',
      },
    ];
  }

  getTodayAppointmentList() {}
}
