import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { CaseserviceService } from '../../caseService/caseservice.service';

@Component({
  selector: 'app-caselist',
  templateUrl: './caselist.component.html',
  styleUrls: ['./caselist.component.css'],
  encapsulation: ViewEncapsulation.None
})
export class CaseslistComponent implements OnInit {
  statusControl = new FormControl('');
  selectedStatus: any

  constructor(private router:Router, private service:CaseserviceService) { }


  onCellClicked(event: any): void {

  // console.log('Cell Clicked', event);

}

onRowClicked(event: any): void {

  // console.log('Row Clicked', event);

}
  onStatusChange(value: string) {
    console.log('Selected status:', value);
    if (!value) {
      this.filteredData = [...this.rowData]; // show all
    } else {
      this.filteredData = this.rowData.filter(
        row => row.status === value
      );
    }
  }

    isModalOpen: boolean = false;
    isCaseReviewOpen: boolean = false;
    selectedCase: any = null;

  openModal(): void {
    this.isModalOpen = true;
  }

  closeModal(): void {
    this.isModalOpen = false;
  }

  submitCase(): void {

    console.log('Confirmed');

    this.isModalOpen = false;
  }



  ngOnInit() {
  }




  columnDefs = [

    {
      headerName: 'CASE ID',
      field: 'caseId',

      cellRenderer: (params: any) => {
        return `
          <a class="case-link">
            ${params.value}
          </a>
        `;
      },

      onCellClicked: (params: any) => {
        this.selectedCase = params.data;      
        this.isCaseReviewOpen = true;
      }
    },

    {
      headerName: 'PATIENT NAME',
      field: 'name',
      flex: 1,
      autoHeight: true,
      cellRenderer: (params: any) => {
        return `
        <div class="patient-cell">
        <img src="${params.data.avatar}" class="avatar"/>
        <div class="text">
        <div class="patient-name">${params.data.patientName}</div>
        <div class="patient-dob">DOB: ${params.data.dob}</div>
        </div>
        </div>
    `;
      }
    },

    {
      headerName: 'PHYSICIAN',
      field: 'physician',
      flex: 1
    },

    {
      headerName: 'TIMELINE',
      field: 'timeline',
      flex: 1,
      cellRenderer: (params: any) => {
        return `
          <div>
            <div class="timeline-title">
            ${params.value}
            </div>
            
            <div class="timeline-date">
            ${params.data.date}
            </div>
          </div>
          `;
      }
    },

    {
      headerName: 'INSURANCE PROVIDER',
      field: 'insurance',
      flex: 1,
      cellRenderer: (params: any) => {
        return `
        <div class="insurance-cell">
        
        <span class="insurance-dot"></span>
        
            ${params.value}
            
          </div>
          `;
      }
    },

    {
      headerName: 'STATUS',
      field: 'status',
      cellRenderer: (params: any) => {
        const map: any = {
          'Triage': 'yellow',
          'Uninitiated': 'gray',
          'Completed': 'green'
        };

        const cls = map[params.value] || 'gray';

        return `<span class="status ${cls}">${params.value}</span>`;
      }
    }

  ];

  defaultColDef = {
    sortable: true,
    filter: false,
    resizable: true
  };

  rowData = [
    {
      caseId: 'tspl-99201',
      patientName: 'Sarah Jenkins',
      dob: '05/12/1978',
      physician: 'Dr. Aris Sloan',
      timeline: 'Today',
      date: 'Mar 23, 2026, 01:00',
      insurance: 'UnitedHealthcare',
      status: 'Triage',
      avatar: 'https://i.pravatar.cc/40?img=1'
    },
    {
      caseId: 'tspl-99202',
      patientName: 'Michael Chen',
      dob: '11/30/1992',
      physician: 'Dr. Jane Aanestad',
      timeline: '1 day ago',
      date: 'Mar 22, 2026, 11:00',
      insurance: 'AETNA',
      status: 'Uninitiated',
      avatar: 'https://i.pravatar.cc/40?img=2'
    },
    {
      caseId: 'tspl-99203',
      patientName: 'Elena Rodriguez',
      dob: '02/15/1965',
      physician: 'Dr. Aris Sloan',
      timeline: '2 days ago',
      date: 'Mar 21, 2026, 09:30',
      insurance: 'Anthem BCBS',
      status: 'Completed',
      avatar: 'https://i.pravatar.cc/40?img=3'
    }
  ];
  statusOptions = [
    { label: 'All', value: '' },
    { label: 'Triage', value: 'Triage' },
    { label: 'Uninitiated', value: 'Uninitiated' },
    { label: 'Completed', value: 'Completed' }
  ];

  filteredData = [...this.rowData];

  viewCase(): void {
    this.isCaseReviewOpen = false;
    this.router.navigate(['/dashboard/cases/viewcases']);
    this.service.viewFullCaseIsActive.next(false)
    this.service.viewFullCaseData.next(this.selectedCase)
  }

  moveToNewCase(){
    this.isCaseReviewOpen = false;
    this.router.navigate(['/dashboard/cases/newCase']);
    this.service.viewFullCaseIsActive.next(false)
  }

}
