import { Component } from '@angular/core';
import { AuthenticationService } from '../../core/services/authentication/authentication.service';
import { SavedUserModel } from '../../core/models/user-management/user.model';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent {
  constructor(private authService: AuthenticationService) {}

  loggedUser() {
    const user: SavedUserModel = this.authService.loggedUser;
    return user;
  }
}
