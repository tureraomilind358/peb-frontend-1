import { Component, Input } from '@angular/core';
import { FormControl } from '@angular/forms';

@Component({
  selector: 'app-radio',
  template: `
    <div class="radio-container" [ngClass]="layout">

      <label class="radio-label">
        {{ label }}
      </label>

      <mat-radio-group
        [formControl]="control"
        class="radio-group">

        <mat-radio-button
          *ngFor="let option of options"
          [value]="option.value"
          class="radio-btn">

          {{ option.label }}

        </mat-radio-button>

      </mat-radio-group>

      <!-- Validation -->
      <div class="error" *ngIf="control.touched && control.invalid">

        <span *ngIf="control.errors?.['required']">
          {{ label }} is required
        </span>

      </div>

    </div>
  `,
  styles: [`
    .radio-container {
      display: flex;
      width: 100%;
      margin-bottom: 16px;
    }

    .radio-container.column {
      flex-direction: column;
    }

    .radio-container.row {
      flex-direction: row;
      align-items: center;
      gap: 16px;
    }

    .radio-label {
      font-weight: 500;
      margin-bottom: 8px;
      color: #333;
    }

    .row .radio-label {
      min-width: 120px;
      margin-bottom: 0;
    }

    .radio-group {
      display: flex;
      gap: 20px;
    }

    .radio-btn {
      font-size: 14px;
    }

    .error {
      color: #f44336;
      font-size: 12px;
      margin-top: 4px;
    }
  `]
})
export class RadioComponent {

  @Input() label!: string;

  @Input() control!: FormControl;

  @Input() layout: 'row' | 'column' = 'column';

  @Input() options:any = [
  { label: 'Male', value: 'Male' },
  { label: 'Female', value: 'Female' },
  { label: 'Other', value: 'Other' },
  { label: 'Unknown', value: 'Unknown' }
]
}