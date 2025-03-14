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
}
