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
    return this.http.get(this.baseUrl + `/${userType}/all`);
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

  //!--> Get users role for dropdown .........................................................................|
  getUserRoles(): Observable<any> {
    return this.http.get(this.baseUrl + `/user-roles`);
  }

  //!--> Get users role for dropdown .........................................................................|
  getUserRolesForDropdown(): Observable<any> {
    return this.http.get(this.baseUrl + `/user-roles/selection`);
  }

  //!--> Get logged user for view .........................................................................|
  findLoggedUser(id: string): Observable<any> {
    return this.http.post(this.baseUrl + `/logged`, { email: id });
  }
}
