import { Component } from '@angular/core';
import { CaseserviceService } from '../../cases/caseService/caseservice.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboardlayout',
  templateUrl: './dashboardlayout.component.html',
  styleUrls: ['./dashboardlayout.component.css']
})
export class DashboardlayoutComponent {
navItemShow:any;
caseData:any;
  constructor(private service: CaseserviceService, private router:Router) {
    this.service
      .viewFullCaseIsActive
      .subscribe(res => {

        // console.log(res);
        this.navItemShow = res;

      });

      this.service.viewFullCaseData.subscribe((res):any=>{
        // console.log(res);
        this.caseData = res;
      })
  }

  handleMenu($event: any) {
    throw new Error('Method not implemented.');
  }
  handleSearch($event: string) {
    throw new Error('Method not implemented.');
  }
  sidebarMenus = [
    {
      label: 'Add',
      icon: 'add'
    },
    {
      label: 'Dashboard',
      icon: 'grid_view'
    },
    {
      label: 'Users',
      icon: 'groups'
    },
    {
      label: 'Calendar',
      icon: 'calendar_month'
    },
    {
      label: 'Reports',
      icon: 'description'
    }
  ];

   backToCase(){
    this.router.navigate(['/dashboard/cases/'])
    this.service.viewFullCaseIsActive.next(true)
  }

}
