import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// Core pages (example)
import { LoginComponent } from './login/login.component';
import { AuthlayoutComponent } from './authlayout/authlayout.component';

const routes: Routes = [
  {
    path: '',
    component: AuthlayoutComponent, children:[
      {path: '', redirectTo: 'login', pathMatch: 'full'},
      { path: 'login', component: LoginComponent }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CoreRoutingModule {}