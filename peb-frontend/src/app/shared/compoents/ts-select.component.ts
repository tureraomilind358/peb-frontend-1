import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FormControl } from '@angular/forms';

@Component({
  selector: 'app-select',
  template: `
   <div class="select-container">

  <mat-form-field
    appearance="outline"
    class="full-width">

    <mat-label>
      {{ label }}
    </mat-label>

    <mat-select
      [formControl]="control"
      (selectionChange)="onChange($event)">

      <mat-option
        *ngIf="placeholder"
        value="">

        {{ placeholder }}

      </mat-option>

      <mat-option
        *ngFor="let option of options"
        [value]="option?.value || option">

        {{ option?.label || option }}

      </mat-option>

    </mat-select>

    <!-- Validation -->

    <mat-error
      *ngIf="control.touched && control.invalid">

      <span *ngIf="control.errors?.['required']">

        {{ label }} is required

      </span>

    </mat-error>

  </mat-form-field>

</div>
  `,
  styles: [`
    .select-container {
  width: 100%;
}

.full-width {
  width: 100%;
}

::ng-deep .mat-mdc-form-field {
  width: 100%;
}

::ng-deep .mat-mdc-text-field-wrapper {
  border-radius: 10px !important;
}

::ng-deep .mat-mdc-form-field-infix {
  min-height: 52px;
  display: flex;
  align-items: center;
}
  `]
})
export class AppSelectComponent {
  @Input() options: any[] = [];
  @Input() label: string = '';
  @Input() placeholder: string = 'Select option';
  @Input() valueKey: string = 'value';
  @Input() labelKey: string = 'label';
  @Input() selectedValue: any;
  @Input() allowAdd: boolean = false;
  @Input() control!: FormControl;

  @Output() valueChange = new EventEmitter<any>();
  @Output() optionsChange = new EventEmitter<any[]>();

  newOption: string = '';

  onChange(event:any) {
    const value = (event.target as HTMLSelectElement).value;
    this.valueChange.emit(value);
  }

  addOption() {
    if (!this.newOption.trim()) return;

    const newItem = {
      [this.valueKey]: this.newOption,
      [this.labelKey]: this.newOption
    };

    this.options = [...this.options, newItem];

    // emit updated list
    this.optionsChange.emit(this.options);

    this.newOption = '';
  }
}