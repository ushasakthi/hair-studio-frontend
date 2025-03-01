import { NgClass, NgIf } from '@angular/common';
import { Component, HostListener } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { BehaviorSubject } from 'rxjs';

@Component({
  selector: 'app-header',
  imports: [RouterLink, NgIf],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  isSticky: boolean = false;
  isProfileDropdownOpen = false;

  // isSidebarToggled
  private sidebarToggled = new BehaviorSubject<boolean>(false);
  isSidebarToggled = false;

  constructor(private router: Router) {
    this.isSidebarToggled$.subscribe((isSidebarToggled) => {
      this.isSidebarToggled = isSidebarToggled;
    });
  }

  // Burger Menu Toggle
  toggle() {
    this.sidebarToggled.next(!this.sidebarToggled.value);
  }

  get isSidebarToggled$() {
    return this.sidebarToggled.asObservable();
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
}
