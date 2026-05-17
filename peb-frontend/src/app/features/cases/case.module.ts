import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { AgGridModule } from 'ag-grid-angular';
import { CasesRoutingModule } from "./case-routing.module";
import { ReactiveFormsModule } from "@angular/forms";
import { SharedModule } from "src/app/shared/shared.module";

import { CaseslistComponent } from "./components/caselist/caselist.component";
import { ViewFullCaseComponent } from "./components/view-full-case/view-full-case.component";
import { NewcaseComponent } from './components/newcase/newcase.component';

@NgModule({
    declarations: [
    CaseslistComponent,
    ViewFullCaseComponent,
    NewcaseComponent
  ],
    imports: [
      CommonModule,
      CasesRoutingModule,
      AgGridModule,
      SharedModule,
      ReactiveFormsModule
    ],
    exports: []
})
export class CasesModule {}