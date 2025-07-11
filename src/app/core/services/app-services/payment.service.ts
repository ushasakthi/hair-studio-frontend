import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ConfigService } from '../shared/config.service';

@Injectable({ providedIn: 'root' })
export class PaymentService {
  baseUrl = '';
  constructor(private http: HttpClient, private apiConfig: ConfigService) {
    this.baseUrl = apiConfig.getBaseUrl() + '/payment';
  }

  // !--> Get all payments .........................................................................................
  getAllPayments(page: number, filter: any, userType: string): Observable<any> {
    let params = new HttpParams();
    params = params.append('page', page.toString());

    return this.http.post(this.baseUrl + `/${userType}`, filter, {
      params: params,
    });
  }

  //!--> Update Payment Status ......................................................................................|
  updatePaymentStatus(id: string, status: string, data: any): Observable<any> {
    return this.http.put(this.baseUrl + `/${id}/${status}/change-status`, data);
  }

  //!--> Get single payment for view .........................................................................|
  getPayment(id: string): Observable<any> {
    return this.http.get(this.baseUrl + `/${id}/details`);
  }
}
