import {
  Component,
  Input
} from '@angular/core';

import {
  AbstractControl,
  FormControl
} from '@angular/forms';

@Component({
  selector: 'app-input',

  template: `

    <div
      class="form-container"
      [ngClass]="layout">

      <!-- ROW LABEL -->

      <label
        *ngIf="layout === 'row'"
        class="row-label">

        {{ label }}

      </label>

      <!-- FIELD -->

      <mat-form-field
        appearance="outline"
        class="full-width custom-field">

        <!-- COLUMN LABEL -->

        <mat-label
          *ngIf="layout === 'column'">

          {{ label }}

        </mat-label>

        <!-- INPUT -->

        <input
          matInput

          [type]="type"

          [placeholder]="placeholder"

          [formControl]="control"

          autocomplete="off"
        />

        <!-- ERRORS -->

        <mat-error
          *ngIf="
            control &&
            control.touched &&
            control.invalid
          ">

          <!-- REQUIRED -->

          <span
            *ngIf="
              control.errors?.['required']
            ">

            {{ label }} is required

          </span>

          <!-- EMAIL -->

          <span
            *ngIf="
              control.errors?.['email']
            ">

            Invalid email format

          </span>

          <!-- MIN LENGTH -->

          <span
            *ngIf="
              control.errors?.['minlength']
            ">

            Minimum
            {{
              control.errors?.['minlength']
                ?.requiredLength
            }}
            characters required

          </span>

          <!-- MAX LENGTH -->

          <span
            *ngIf="
              control.errors?.['maxlength']
            ">

            Maximum
            {{
              control.errors?.['maxlength']
                ?.requiredLength
            }}
            characters allowed

          </span>

          <!-- PATTERN -->

          <span
            *ngIf="
              control.errors?.['pattern']
            ">

            Invalid format

          </span>

        </mat-error>

      </mat-form-field>

    </div>

  `,

  styles: [`

    /* =========================
        CONTAINER
    ========================== */

    .form-container {

      width: 100%;

      margin-bottom: 16px;

    }

    /* =========================
        COLUMN LAYOUT
    ========================== */

    .column {

      display: flex;

      flex-direction: column;

    }

    /* =========================
        ROW LAYOUT
    ========================== */

    .row {

      display: flex;

      align-items: center;

      gap: 12px;

    }

    /* =========================
        ROW LABEL
    ========================== */

    .row-label {

      min-width: 180px;

      font-size: 14px;

      font-weight: 500;

      color: #374151;

    }

    /* =========================
        FIELD
    ========================== */

    .full-width {

      width: 100%;

    }

    .custom-field {

      flex: 1;

    }

    /* =========================
        INPUT
    ========================== */

    input.mat-input-element {

      font-size: 14px;

    }

    /* =========================
        MATERIAL FIX
    ========================== */

    ::ng-deep .mat-form-field-outline {

      border-radius: 10px;

    }

    ::ng-deep .mat-form-field-wrapper {

      margin: 0;

      padding-bottom: 0;

    }

    /* =========================
        ERROR
    ========================== */

    mat-error {

      font-size: 12px;

    }

    /* =========================
        MOBILE
    ========================== */

    @media (max-width: 768px) {

      .row {

        flex-direction: column;

        align-items: stretch;

      }

      .row-label {

        min-width: 100%;

      }

    }

  `]
})

export class AppInputComponent {

  @Input()
  label: string = '';

  @Input()
  type: string = 'text';

  @Input()
  placeholder: string = '';

  @Input()
  control!: FormControl;

  @Input()
  layout: 'row' | 'column' = 'column';

}