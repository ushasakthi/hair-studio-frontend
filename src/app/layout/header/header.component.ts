import { CommonModule, NgClass, NgIf } from '@angular/common';
import { Component, HostListener } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { SavedUserModel } from '../../core/models/user-management/user.model';
import { AuthenticationService } from '../../core/services/authentication/authentication.service';
import { ToggleService } from '../../core/services/shared/toggle.service';

@Component({
  selector: 'app-header',
  imports: [CommonModule, RouterLink, NgIf],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  isSticky: boolean = false;
  isProfileDropdownOpen = false;

  // isSidebarToggled
  private sidebarToggled = new BehaviorSubject<boolean>(false);
  isSidebarToggled = false;

  constructor(
    private router: Router,
    private authService: AuthenticationService,
    private toggleService: ToggleService
  ) {
    this.toggleService.isSidebarToggled$.subscribe((isSidebarToggled) => {
      this.isSidebarToggled = isSidebarToggled;
    });
  }

  loggedUser() {
    const user: SavedUserModel = this.authService.loggedUser;
    return user;
  }

  // Burger Menu Toggle
  toggle() {
    this.toggleService.toggle();
  }

  // Header Sticky
  @HostListener('window:scroll', ['$event'])
  checkScroll() {
    const scrollPosition =
      window.scrollY ||
      document.documentElement.scrollTop ||
      document.body.scrollTop ||
      0;
    if (scrollPosition >= 50) {
      this.isSticky = true;
    } else {
      this.isSticky = false;
    }
  }

  // Dropdown Menu

  toggleProfileDropdown() {
    this.isProfileDropdownOpen = !this.isProfileDropdownOpen;
  }

  @HostListener('document:click', ['$event'])
  handleClickOutside(event: Event) {
    const target = event.target as HTMLElement;

    if (!target.closest('.profile-menu')) {
      this.isProfileDropdownOpen = false;
    }
  }

  lockSystem() {
    this.authService.lock();

    this.router.navigate(['/account/lock-screen']);
  }

  logout() {
    this.authService.logout();

    this.router.navigate(['/account/login']);
  }
}
