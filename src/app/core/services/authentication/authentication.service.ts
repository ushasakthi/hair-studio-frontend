import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { LoginReqModel } from '../../models/authentication/login-req.model';
import { LoginResModel } from '../../models/authentication/login-res.model';
import {
  RegisterUserModel,
  SavedUserModel,
} from '../../models/user-management/user.model';
import { ConfigService } from '../shared/config.service';
import { MainConfigure } from '../../enums/system/main-configuration';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthenticationService {
  baseUrl = '';

  constructor(
    private http: HttpClient,
    private apiConfig: ConfigService,
    private router: Router
  ) {
    this.baseUrl = apiConfig.getBaseUrl() + '/auth';
  }

  //!--> Backend health checker......................................................|
  health(): Observable<any> {
    return this.http.get<any>(this.apiConfig.getBaseUrl() + `/health`);
  }

  //!--> Validate token..............................................................|
  validate() {
    const path = '/access-route';
    return this.http.get<any>(this.baseUrl + path);
  }

  //!--> Login to system.............................................................|
  login(credentials: LoginReqModel): Observable<any> {
    const path = '/login';
    return this.http.post<any>(this.baseUrl + path, credentials);
  }

  //!--> Main configuration setter....................................................|
  public setConfigurationData(loggedUser: LoginResModel) {
    // Save JWT token
    localStorage.setItem(MainConfigure.JWT_TOKEN, loggedUser.jwtToken);

    // Save currently logged user data
    localStorage.setItem(MainConfigure.LOGGED_USER, loggedUser.userData);

    //!-- save permission of user
    // // Save logged user permissions
    // localStorage.setItem(
    //   MainConfigure.ACCESS_PERMISSIONS,
    //   loggedUser.accessNumbers
    // );
  }

  //!--> Getters......................................................................|
  // Get authentication token
  public get authToken() {
    return localStorage.getItem(MainConfigure.JWT_TOKEN);
  }

  // Get logged user data
  public get loggedUser() {
    const activeUser = localStorage.getItem(MainConfigure.LOGGED_USER);
    const userData: SavedUserModel = JSON.parse(activeUser ?? '{}');
    return userData;
  }

  //!--> Logout from system..........................................................|
  logout() {
    localStorage.removeItem(MainConfigure.JWT_TOKEN);
    localStorage.removeItem(MainConfigure.LOGGED_USER);
    this.router.navigate(['/account/login']);
  }

  //!--> Lock system..........................................................|
  lock() {
    localStorage.removeItem(MainConfigure.JWT_TOKEN);
    this.router.navigate(['/account/lock-screen']);
  }

  //!--> Register to system.............................................................|
  register(data: RegisterUserModel): Observable<any> {
    const path = '/register';
    return this.http.post<any>(this.baseUrl + path, data);
  }

  //!--> reset request to system.............................................................|
  resetPasswordRequest(data: any): Observable<any> {
    const path = '/resetrequest';
    return this.http.post<any>(this.baseUrl + path, data);
  }

  //!--> reset password to system.............................................................|
  resetPassword(data: any): Observable<any> {
    const path = '/resetpassword';
    return this.http.post<any>(this.baseUrl + path, data);
  }
}
