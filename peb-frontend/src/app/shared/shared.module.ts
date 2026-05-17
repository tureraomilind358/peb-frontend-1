import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatRadioModule } from '@angular/material/radio';

import { AppSelectComponent } from './compoents/ts-select.component';
import { AppModalComponent } from './compoents/ts-modal.component';
import { AppTextareaComponent } from './compoents/ts-text-area.component';
import { AppInputComponent } from './compoents/ts-input.component';
import { ButtonComponent } from './compoents/ts-button.component';
import { AppCardComponent } from './compoents/ts.card.component';
import { AppCalendarComponent } from './compoents/ts-calender.component';
import { AppFileInputComponent } from './compoents/ts-fileinput.component';
import { LoadingComponent } from './compoents/ts-loading.component';
import { IconComponent } from './compoents/ts-icon.component';
import { RadioComponent } from './compoents/ts-radio.component';
import { NavbarComponent } from './compoents/ts-navbar.component';
import { SidebarComponent } from './compoents/ts-sidebar.component';
import { AppAgGridTableComponent } from './compoents/ts-ag-grid-table.component';
import { AgGridModule } from 'ag-grid-angular';

@NgModule({
  declarations: [
    AppSelectComponent,
    AppModalComponent,
    AppTextareaComponent,
    AppInputComponent,
    ButtonComponent,
    AppCardComponent,
    AppCalendarComponent,
    AppFileInputComponent,
    LoadingComponent,
    IconComponent,
    RadioComponent,
    NavbarComponent,
    SidebarComponent,
    AppAgGridTableComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,   // required for ngModel
    MatFormFieldModule,
    MatInputModule,
    MatCardModule,
    MatButtonModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatInputModule,
    MatProgressSpinnerModule,
    MatRadioModule,
    FormsModule,
    AgGridModule

  ],
  exports: [
    CommonModule,
    AppSelectComponent,   // 👈 make reusable everywhere
    AppModalComponent,
    AppTextareaComponent,
    AppInputComponent,
    ButtonComponent,
    AppCardComponent,
    AppCalendarComponent,
    AppFileInputComponent,
    LoadingComponent,
    IconComponent,
    RadioComponent,
    NavbarComponent,
    SidebarComponent,
    AppAgGridTableComponent
  ]
})
export class SharedModule {}