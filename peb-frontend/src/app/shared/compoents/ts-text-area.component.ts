import { Component, Input } from '@angular/core';
import { FormControl } from '@angular/forms';

@Component({
  selector: 'app-textarea',
  template: `
    <mat-form-field appearance="outline" class="full-width custom-field">
      <mat-label>{{ label }}</mat-label>

      <textarea
        matInput
        [formControl]="control"
        [placeholder]="placeholder"
        [rows]="rows"
      ></textarea>

      <!-- Validation Errors -->
      <mat-error *ngIf="control.touched && control.invalid">
        
        <span *ngIf="control.errors?.['required']">
          {{ label }} is required
        </span>

        <span *ngIf="control.errors?.['minlength']">
          Minimum {{ control.errors?.['minlength'].requiredLength }} characters required
        </span>

        <span *ngIf="control.errors?.['maxlength']">
          Maximum {{ control.errors?.['maxlength'].requiredLength }} characters allowed
        </span>

      </mat-error>
    </mat-form-field>
  `,
  styles: [`
    .full-width {
      width: 100%;
    }

    .custom-field {
      margin-bottom: 18px;
    }

    textarea.mat-input-element {
      font-size: 14px;
      line-height: 1.5;
      padding: 10px 0;
      resize: vertical; /* allow resize */
      min-height: 80px;
    }

    .mat-form-field-appearance-outline .mat-form-field-outline {
      border-radius: 8px;
    }

    .mat-form-field.mat-focused .mat-form-field-outline-thick {
      color: #3f51b5;
    }

    .mat-form-field.mat-form-field-invalid .mat-form-field-outline-thick {
      color: #f44336;
    }

    mat-error {
      font-size: 12px;
      font-weight: 500;
    }
  `]
})
export class AppTextareaComponent {
  @Input() label!: string;
  @Input() placeholder: string = '';
  @Input() rows: number = 3;
  @Input() control!: FormControl;
}