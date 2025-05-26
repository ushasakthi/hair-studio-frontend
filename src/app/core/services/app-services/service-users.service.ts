import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ConfigService } from '../shared/config.service';

@Injectable({ providedIn: 'root' })
export class ServiceUsersService {
  baseUrl = '';
  constructor(private http: HttpClient, private apiConfig: ConfigService) {
    this.baseUrl = apiConfig.getBaseUrl() + '/service-users';
  }

  //!--> Create new service user.................................................................................|
  addServiceUser(data: any): Observable<any> {
    return this.http.post(this.baseUrl, data);
  }

  //!--> Get staff all services...................................................................|
  getstaffServices(id: string): Observable<any> {
    return this.http.get(this.baseUrl + `/${id}/service`);
  }

  //!--> Update service user status......................................................................................|
  changeStatus(id: string): Observable<any> {
    return this.http.put(this.baseUrl + `/${id}`, {});
  }

  //!--> delete service user assigned record...............................................................|
  deleteStaffService(id: string): Observable<any> {
    return this.http.delete(this.baseUrl + `/${id}`);
  }

  //!--> Get services of all staffs...................................................................|
  getServiceStaffs(id: string): Observable<any> {
    return this.http.get(this.baseUrl + `/${id}/staff`);
  }
}
