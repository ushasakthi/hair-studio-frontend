import { Component } from '@angular/core';
import { NgScrollbarModule } from 'ngx-scrollbar';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NgClass, NgFor, NgIf } from '@angular/common';
import { BehaviorSubject } from 'rxjs';
import { MENU } from './menu';
import { MenuItem } from './menu.model';
import { PermissionCheckService } from '../../core/services/shared/permission-check.service';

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
  menuItems: any[] = [];

  constructor(private permissionCheckService: PermissionCheckService) {}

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

  //!--> Module blocking level...............................................|
  showModelTab(moduleId: number) {
    const module = this.menuItems.find((item) => item.id === moduleId);

    if (!module.subItems || module.subItems.length === 0) {
      return true;
    }

    const modulePermissions = module.subItems.map(
      (item: any) => item.permission
    );

    return this.permissionCheckService.confirm(modulePermissions[0]);
  }
}
