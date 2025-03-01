import { Component } from '@angular/core';
import { NgScrollbarModule } from 'ngx-scrollbar';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NgClass, NgFor, NgIf } from '@angular/common';
import { BehaviorSubject } from 'rxjs';
import { MENU } from './menu';
import { MenuItem } from './menu.model';

@Component({
  selector: 'app-sidebar',
  imports: [
    NgScrollbarModule,
    RouterLinkActive,
    RouterLink,
    NgClass,
    NgFor,
    NgIf,
  ],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
})
export class SidebarComponent {
  // isSidebarToggled
  private sidebarToggled = new BehaviorSubject<boolean>(false);
  isSidebarToggled = false;

  menuItems: any[] = [];

  constructor() {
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

  ngOnInit() {
    this.initialize();
  }

  /**
   * Initialize
   */
  initialize(): void {
    this.menuItems = MENU;
  }

  hasItems(item: MenuItem): boolean {
    return item.subItems && item.subItems.length > 0;
  }

  // Accordion
  openSectionIndex: number = -1;

  toggleSection(index: number): void {
    if (this.openSectionIndex === index) {
      this.openSectionIndex = -1;
    } else {
      this.openSectionIndex = index;
    }
  }

  isSectionOpen(index: number): boolean {
    return this.openSectionIndex === index;
  }
}
