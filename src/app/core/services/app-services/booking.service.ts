import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ConfigService } from '../shared/config.service';
import { filterAvailableSlotModel } from '../../models/booking/booking.model';

@Injectable({ providedIn: 'root' })
export class BookingService {
  baseUrl = '';
  constructor(private http: HttpClient, private apiConfig: ConfigService) {
    this.baseUrl = apiConfig.getBaseUrl() + '/bookings';
  }

  //!--> Create new booking.................................................................................|
  addBooking(data: any): Observable<any> {
    return this.http.post(this.baseUrl, data);
  }

  //!--> Get date wise booking...................................................................|
  getDateWiseBooking(userType: string, date: string): Observable<any> {
    return this.http.get(this.baseUrl + `/${userType}/${date}/bookings`);
  }

  //!--> Get slots of salon...................................................................|
  getAllSlots(): Observable<any> {
    return this.http.get(this.baseUrl + `/slots`);
  }

  //!--> Get available slots of salon...................................................................|
  getAvailableSlots(dto: filterAvailableSlotModel): Observable<any> {
    return this.http.post(this.baseUrl + `/available-slots`, dto);
  }

  //!--> Get calendar events of salon...................................................................|
  getCalendarEvents(userType: string): Observable<any> {
    return this.http.get(this.baseUrl + `/${userType}/calendar-events`);
  }

  //!--> Get booking...................................................................|
  getBooking(id: string): Observable<any> {
    return this.http.get(this.baseUrl + `/${id}/details`);
  }

  //!--> update booking status...................................................................|
  updateBookingStatus(id: string, status: string): Observable<any> {
    return this.http.put(this.baseUrl + `/${id}/${status}/change-status`, {});
  }

  //!--> Reshedule Booking.................................................................................|
  rescheduleBooking(data: any): Observable<any> {
    return this.http.post(this.baseUrl + `/rechedule`, data);
  }

  getCustomerBookings(id: string): Observable<any> {
    return this.http.get(this.baseUrl + `/${id}/customer-bookings`);
  }

  getStaffBookings(id: string): Observable<any> {
    return this.http.get(this.baseUrl + `/${id}/staff-bookings`);
  }
}
