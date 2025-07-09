import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ConfigService } from '../shared/config.service';

@Injectable({
  providedIn: 'root',
})
export class PermissionService {
  baseUrl = '';
  constructor(private http: HttpClient, private apiConfig: ConfigService) {
    this.baseUrl = apiConfig.getBaseUrl() + '/permission';
  }

  // !--> Get permissions ......................................................
  getSystemPermissions(): Observable<any> {
    return this.http.get(this.baseUrl + '/all');
  }

  getRolePermissions(id: string): Observable<any> {
    return this.http.get(this.baseUrl + `/permissions/${id}`);
  }

  managePermissions(
    id: string,
    data: { permissions: string[] }
  ): Observable<any> {
    return this.http.put(this.baseUrl + `/manage/${id}`, data);
  }
}
