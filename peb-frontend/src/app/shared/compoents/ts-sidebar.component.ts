// reusable-sidebar.component.ts

import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-sidebar',
  template: `
    <div class="sidebar">

      <div
        *ngFor="let item of menuItems"
        class="menu-item"
        [class.active]="selectedItem === item.label"
        (click)="selectMenu(item)"
      >
        <mat-icon>{{ item.icon }}</mat-icon>

        <div
          class="active-line"
          *ngIf="selectedItem === item.label"
        ></div>
      </div>

    </div>
  `,
  styles: [`
    
    .sidebar {
      width: 80px;
      height: 96.5vh;
      background: #f5f5f5;

      display: flex;
      flex-direction: column;
      align-items: center;

      padding-top: 24px;
      gap: 28px;

      border-right: 1px solid #e5e7eb;
    }

    .menu-item {
      width: 48px;
      height: 48px;

      display: flex;
      align-items: center;
      justify-content: center;

      position: relative;

      border-radius: 10px;
      cursor: pointer;

      transition: all 0.3s ease;
    }

    .menu-item mat-icon {
      font-size: 30px;
      width: 30px;
      height: 30px;

      color: #6b7280;
    }

    .menu-item.active {
      background: #0f8b8d;
    }

    .menu-item.active mat-icon {
      color: #ffffff;
    }

    .active-line {
      position: absolute;
      right: -16px;

      width: 4px;
      height: 40px;

      background: #0f8b8d;
      border-radius: 10px;
    }

    .menu-item:hover {
      background: #e5e7eb;
    }

    .menu-item.active:hover {
      background: #0f8b8d;
    }

    @media screen and (max-width: 768px) {

      .sidebar {
        width: 70px;
      }

      .menu-item {
        width: 42px;
        height: 42px;
      }

      .menu-item mat-icon {
        font-size: 26px;
      }
    }

  `]
})
export class SidebarComponent {

  @Input() menuItems: any[] = [
    {
      label: 'Add',
      icon: 'add'
    },
    {
      label: 'Dashboard',
      icon: 'grid_view'
    },
    {
      label: 'Users',
      icon: 'groups'
    },
    {
      label: 'Calendar',
      icon: 'calendar_month'
    },
    {
      label: 'Reports',
      icon: 'description'
    }
  ];

  @Output() menuClick = new EventEmitter<any>();

  selectedItem: string = 'Users';

  selectMenu(item: any): void {
    this.selectedItem = item.label;
    this.menuClick.emit(item);
  }
}