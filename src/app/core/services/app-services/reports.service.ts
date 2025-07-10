import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ConfigService } from '../shared/config.service';
@Injectable({
  providedIn: 'root',
})
export class ReportsService {
  baseUrl = '';
  constructor(private http: HttpClient, private apiConfig: ConfigService) {
    this.baseUrl = apiConfig.getBaseUrl() + '/reports';
  }

  paymentCollectionReport(filter: any): Observable<any> {
    return this.http.post(this.baseUrl + '/payment-collection', filter);
  }

  paymentCollectionGraph(filter: any): Observable<any> {
    return this.http.post(this.baseUrl + '/payment-collection-graph', filter);
  }

  bookingSummaryReport(filter: any): Observable<any> {
    return this.http.post(this.baseUrl + '/booking-summary', filter);
  }

  bookingSummayGraph(filter: any): Observable<any> {
    return this.http.post(this.baseUrl + '/booking-summary-graph', filter);
  }
}
