// reusable-navbar.component.ts

import {
  Component,
  EventEmitter,
  Input,
  Output
} from '@angular/core';

import {
  FormControl
} from '@angular/forms';

@Component({
  selector: 'app-navbar',

  template: `

<nav class="navbar">

  <!-- LEFT -->
  <div class="navbar-left">

    <div class="search-box">

      <!-- <mat-icon class="search-icon" style="height: 60px !important; width: 60px !important; font-size: 30px !important; position: absolute; top: 20px;  z-index: 1;">
        search
      </mat-icon> -->

      <app-input

        [type]="'text'"

        [placeholder]="placeholder"

        [control]="searchControl" style="height: 60px !important;">

      </app-input>

    </div>

  </div>

  <!-- RIGHT -->

  <div class="navbar-right">

    <button
      mat-icon-button
      class="notification-btn">

      <mat-icon>
        notifications_none
      </mat-icon>

    </button>

    <div class="user-section">

      <span class="user-name">
        {{ userName }}
      </span>

    </div>

  </div>

</nav>

  `,

  styles: [`

.navbar {
  height: 72px;
  padding: 0px 24px;
  background: #ffffff;

  display: flex;
  align-items: center;
  justify-content: space-between;

  border-bottom: 1px solid #e5e7eb;
}

/* LEFT */

.navbar-left {
  flex: 1;
}

.search-box {
  width: 500px;

  display: flex;
  align-items: center;
  gap: 1px;
}

.search-icon {
  color: #4b5563;
  font-size: 24px;
}

/* RIGHT */

.navbar-right {
  display: flex;
  align-items: center;
  gap: 20px;
}

.notification-btn {
  color: #374151;
}

.user-name {
  font-size: 16px;
  font-weight: 600;
  color: #111827;
}

/* RESPONSIVE */

@media screen and (max-width: 768px) {

  .search-box {
    width: 100%;
  }

  .user-name {
    display: none;
  }

}

  `]

})
export class NavbarComponent {

  @Input()
  placeholder: string =
    'Universal Search...';

  @Input()
  userName: string =
    'Admin User';

  @Output()
  searchChange =
    new EventEmitter<string>();

  /* FORM CONTROL */

  searchControl =
    new FormControl('');

  constructor() {

    /* VALUE CHANGES */

    this.searchControl
      .valueChanges
      .subscribe(value => {

        this.searchChange.emit(
          value || ''
        );

      });

  }

}