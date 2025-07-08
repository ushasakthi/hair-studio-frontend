import { Component } from '@angular/core';
import { LoaderComponent } from '../../shared/ui/common/loader/loader.component';
import { PageTitleComponent } from '../../shared/ui/common/page-title/page-title.component';
import { SavedUserModel } from '../../core/models/user-management/user.model';
import {
  HeaderItems,
  OpenType,
} from '../../core/models/shared/page-title.model';
import { AuthenticationService } from '../../core/services/authentication/authentication.service';
import { Behavior } from '../../core/enums/shared/behavior.enum';
import { UserAccess } from '../../core/enums/app-enums/user.enum';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-my-profile',
  imports: [
    CommonModule,
    PageTitleComponent,
    LoaderComponent,
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
  ],
  templateUrl: './my-profile.component.html',
  styleUrl: './my-profile.component.scss',
})
export class MyProfileComponent {
  loggedUser: SavedUserModel = {} as SavedUserModel;
  isLoading: boolean = false;

  //!--> Page tiele data structure...................................................|
  headerItems: HeaderItems = {
    title: 'My Profile',
    button: {
      show: false,
      permission: [UserAccess.ADMIN],
      action: OpenType.OPEN_POPUP,
      name: 'Create Service',
      target: Behavior.CREATE_MODE,
    },
    breadcrumb: [
      {
        name: 'My Profile',
        link: '',
        active: true,
      },
    ],
  };

  constructor(private authService: AuthenticationService) {}

  ngOnInit() {
    this.loggedUser = this.authService.loggedUser;
  }
}
