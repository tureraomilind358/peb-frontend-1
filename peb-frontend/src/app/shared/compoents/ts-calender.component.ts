import { Component } from '@angular/core';
import { FormControl } from '@angular/forms';

@Component({
  selector: 'app-calendar',
  template: `
  <mat-form-field appearance="outline" class="full-width">
  <mat-label>Select Date</mat-label>

  <input
    matInput
    [matDatepicker]="picker"
    [formControl]="dateControl"
    (dateChange)="onDateChange($event)"
  />

  <mat-datepicker-toggle matSuffix [for]="picker"></mat-datepicker-toggle>

  <mat-datepicker #picker></mat-datepicker>
</mat-form-field>`,
  styles: [`
    .full-width {
  width: 100%;
}

mat-form-field {
  margin-bottom: 16px;
}

/* Optional styling */
.mat-form-field {
  border-radius: 8px;
}`]
})
export class AppCalendarComponent {

  dateControl = new FormControl();

  minDate = new Date(2020, 0, 1);
  maxDate = new Date(2030, 11, 31);

  onDateChange(event: any) {
    console.log('Selected Date:', event.value);
  }
}