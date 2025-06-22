import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ConfigService } from '../shared/config.service';

@Injectable({ providedIn: 'root' })
export class UserService {
  baseUrl = '';
  constructor(private http: HttpClient, private apiConfig: ConfigService) {
    this.baseUrl = apiConfig.getBaseUrl() + '/user';
  }

  // !--> Get all users .........................................................................................
  getAllUsersbyType(userType: string): Observable<any> {
    return this.http.get(this.baseUrl + `/${userType}`);
  }

  //!--> Create new users.................................................................................|
  createNewUser(data: any): Observable<any> {
    return this.http.post(this.baseUrl, data);
  }

  //!--> Update USer ......................................................................................|
  updateUser(id: string, data: any): Observable<any> {
    return this.http.put(this.baseUrl + `/${id}`, data);
  }

  //!--> Get single user for view .........................................................................|
  getUser(id: string): Observable<any> {
    return this.http.get(this.baseUrl + `/${id}/single`);
  }

  //!--> Update USer ......................................................................................|
  changeStatus(id: string): Observable<any> {
    return this.http.put(this.baseUrl + `/${id}/disable-user`, {});
  }

  //!--> Get users for dropdown .........................................................................|
  getAllUsersForDropdown(userType: string): Observable<any> {
    return this.http.get(this.baseUrl + `/${userType}/selection`);
  }
}
