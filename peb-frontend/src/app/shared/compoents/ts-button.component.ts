import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-button',
  template: `
    <button
      mat-raised-button
      [ngClass]="color"
      [disabled]="disabled"
      class="custom-btn"
      (click)="onClick.emit($event)"
    >
      <mat-icon *ngIf="icon" class="btn-icon">{{ icon }}</mat-icon>
      {{ label }}
    </button>
  `,
  styles: [`
    .custom-btn {
      width: 100%;
      border-radius: 8px;
      padding: 8px 16px;
      font-weight: 500;
      text-transform: none;
      transition: all 0.3s ease;
    }

    .custom-btn:hover {
      transform: translateY(-1px);
      box-shadow: 0 4px 10px rgba(0,0,0,0.15);
    }

    .btn-icon {
      margin-right: 6px;
      font-size: 18px;
      vertical-align: middle;
    }

        /* primary button */
.primary {
  background-color: #1f7a63 !important;
  color: #ffffff !important;   /* ✅ ADD THIS */

  border: none;
  width: 100%;
  padding: 0.9rem;
  font-size: 1rem;
  font-weight: 600;
  font-family: 'Inter', sans-serif;
  border-radius: 40px;
  cursor: pointer;
  transition: all 0.2s ease;
  margin-bottom: 1rem;
  box-shadow: 0 4px 8px rgba(31,122,99,0.2);
}

.primary .btn-icon {
  color: #ffffff !important;
}

    .primary:hover {
      background-color: #166352;
      transform: translateY(-1px);
      box-shadow: 0 10px 20px -8px rgba(31,122,99,0.4);
    }

      .secondary {
      width: 100%;
      background-color: transparent;
      border: 1px solid #D4E2DC;
      padding: 0.85rem;
      border-radius: 40px;
      font-weight: 600;
      font-size: 0.95rem;
      font-family: 'Inter', sans-serif;
      color: #1C3C35;
      cursor: pointer;
      transition: all 0.2s;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      background: #FEFEFE;
    }

    .secondary i {
      font-size: 1rem;
      color: #1f7a63;
    }

    .secondary:hover {
      background-color: #F4FCF9;
      border-color: #1f7a63;
    }
  `]
})
export class ButtonComponent {
  @Input() label!: string;
  @Input() color: 'primary' | 'secondary' | 'accent' | 'warn' = 'primary';
  @Input() icon?: string;
  @Input() disabled: boolean = false;

  @Output()
  onClick = new EventEmitter<Event>();

  handleClick(event: Event): void {

    event.stopPropagation();

    this.onClick.emit(event);

  }
}