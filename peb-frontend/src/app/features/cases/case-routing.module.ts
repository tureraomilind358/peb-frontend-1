import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CaseslistComponent } from './components/caselist/caselist.component';
import { ViewFullCaseComponent } from './components/view-full-case/view-full-case.component';
import { NewcaseComponent } from './components/newcase/newcase.component';

const routes: Routes = [  
  {path: '', component: CaseslistComponent},
  {path: 'viewcases', component: ViewFullCaseComponent},
  {path: 'newCase', component: NewcaseComponent}
  
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CasesRoutingModule { }
