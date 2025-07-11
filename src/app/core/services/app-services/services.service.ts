import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ConfigService } from '../shared/config.service';

@Injectable({ providedIn: 'root' })
export class ServicesService {
  baseUrl = '';
  constructor(private http: HttpClient, private apiConfig: ConfigService) {
    this.baseUrl = apiConfig.getBaseUrl() + '/services';
  }

  // !--> Get all services .........................................................................................
  getAllServices(page: number, filter: any): Observable<any> {
    let params = new HttpParams();
    params = params.append('page', page.toString());

    return this.http.post(this.baseUrl + `/all-services`, filter, {
      params: params,
    });
  }

  //!--> Create new service.................................................................................|
  createNewService(data: any): Observable<any> {
    return this.http.post(this.baseUrl, data);
  }

  //!--> Update Service ......................................................................................|
  updateService(id: string, data: any): Observable<any> {
    return this.http.put(this.baseUrl + `/${id}`, data);
  }

  //!--> Get single service for view .........................................................................|
  getService(id: string): Observable<any> {
    return this.http.get(this.baseUrl + `/${id}/single`);
  }

  //!--> Update service status ......................................................................................|
  changeStatus(id: string): Observable<any> {
    return this.http.put(this.baseUrl + `/${id}/disable`, {});
  }

  // !--> Get all active services for dropdown .........................................................................................
  getAllServiceDropdown(): Observable<any> {
    return this.http.get(this.baseUrl + `/selection`);
  }
}
