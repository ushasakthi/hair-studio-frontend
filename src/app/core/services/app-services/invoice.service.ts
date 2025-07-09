import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ConfigService } from '../shared/config.service';

@Injectable({ providedIn: 'root' })
export class InvoiceService {
  baseUrl = '';
  constructor(private http: HttpClient, private apiConfig: ConfigService) {
    this.baseUrl = apiConfig.getBaseUrl() + '/invoice';
  }

  // !--> Get all invoices .........................................................................................
  getAllInvoices(userType: string): Observable<any> {
    return this.http.get(this.baseUrl + `/${userType}`);
  }

  //!--> Update Invoice Status ......................................................................................|
  updateInvoiceStatus(id: string, status: string): Observable<any> {
    return this.http.put(this.baseUrl + `/${id}/${status}/change-status`, {});
  }

  //!--> Get single invoices for view .........................................................................|
  getInvoice(id: string): Observable<any> {
    return this.http.get(this.baseUrl + `/${id}/details`);
  }
}
