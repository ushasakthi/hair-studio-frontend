import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ConfigService } from '../shared/config.service';

@Injectable({
  providedIn: 'root',
})
export class AppConfigService {
  baseUrl = '';
  constructor(private http: HttpClient, private apiConfig: ConfigService) {
    this.baseUrl = apiConfig.getBaseUrl() + '/app-config';
  }

  getAppVersion() {
    return this.http.get(this.baseUrl + '/version');
  }
}
