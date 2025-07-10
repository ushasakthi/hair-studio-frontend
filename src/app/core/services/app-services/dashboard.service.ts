import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ConfigService } from '../shared/config.service';

@Injectable({ providedIn: 'root' })
export class DashboardService {
  baseUrl = '';
  constructor(private http: HttpClient, apiConfig: ConfigService) {
    this.baseUrl = apiConfig.getBaseUrl() + '/dashboard';
  }

  getDashboardCounters(): Observable<any> {
    return this.http.get(this.baseUrl + '/counters');
  }

  getBookingByStatus(): Observable<any> {
    return this.http.get(this.baseUrl + '/booking-by-status');
  }

  getStaffBookingGraph(): Observable<any> {
    return this.http.get(this.baseUrl + '/booking-by-staff');
  }
}
