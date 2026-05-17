import { NgModule } from "@angular/core";
import { ReactiveFormsModule } from "@angular/forms";
import { SharedModule } from "src/app/shared/shared.module";
import { CoreRoutingModule } from "./auth-routing.module";

import { LoginComponent } from "./login/login.component";
import { AuthlayoutComponent } from "./authlayout/authlayout.component";
import { CommonModule } from "@angular/common";


@NgModule({
    declarations: [
        AuthlayoutComponent,
        LoginComponent
    ],
    imports: [
        CommonModule,
        ReactiveFormsModule,
        CoreRoutingModule,
        SharedModule
    ]
})
export class AuthModule {};