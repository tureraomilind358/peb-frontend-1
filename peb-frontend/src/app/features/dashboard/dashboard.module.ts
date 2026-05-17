import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from 'src/app/shared/shared.module';
import { CasesModule } from '../cases/case.module';

import { DashboardRoutingModule } from './dashboard-routing.module';
import { DashboardlayoutComponent } from './dashboardlayout/dashboardlayout.component';


@NgModule({
  declarations: [
    DashboardlayoutComponent
  ],
  imports: [
    CommonModule,
    DashboardRoutingModule,
    SharedModule,
    CasesModule,
  ]
})
export class DashboardModule { }
