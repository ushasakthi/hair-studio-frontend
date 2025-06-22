import { Component } from '@angular/core';
import { NgScrollbarModule } from 'ngx-scrollbar';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule, NgClass, NgFor, NgIf } from '@angular/common';
import { BehaviorSubject } from 'rxjs';
import { MENU } from './menu';
import { MenuItem } from './menu.model';
import { PermissionCheckService } from '../../core/services/shared/permission-check.service';
import { ToggleService } from '../../core/services/shared/toggle.service';

@Component({
  selector: 'app-sidebar',
  imports: [
    CommonModule,
    NgScrollbarModule,
    RouterLinkActive,
    RouterLink,
    NgFor,
    NgIf,
  ],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
})
export class SidebarComponent {
  menuItems: any[] = [];

  // isSidebarToggled
  isSidebarToggled = false;

  // isToggled
  isToggled = true;

  constructor(
    private permissionCheckService: PermissionCheckService,
    private toggleService: ToggleService
  ) {
    this.toggleService.isSidebarToggled$.subscribe((isSidebarToggled) => {
      this.isSidebarToggled = isSidebarToggled;
      console.log(this.isSidebarToggled);
    });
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

  // Burger Menu Toggle
  toggle() {
    this.toggleService.toggle();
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

  //!--> Module blocking level...............................................|
  showModelTab(moduleId: number) {
    const module = this.menuItems.find((item) => item.id === moduleId);

    return this.permissionCheckService.confirm(module.permission);
  }
}
