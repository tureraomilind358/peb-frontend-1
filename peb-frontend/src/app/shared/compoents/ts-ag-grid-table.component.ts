import {
  Component,
  Input,
  Output,
  EventEmitter
} from '@angular/core';

@Component({
  selector: 'app-table',

  template: `
  
    <div
      class="ag-theme-alpine custom-grid">

      <ag-grid-angular
        style="width: 100%; height: 100%;"

        [rowData]="rowData"
        [columnDefs]="columnDefs"
        [defaultColDef]="defaultColDef"

        [pagination]="pagination"
        [paginationPageSize]="paginationPageSize"

        [rowSelection]="rowSelection"

        [animateRows]="true"

        (gridReady)="onGridReady($event)"
        (cellClicked)="cellClicked.emit($event)"
        (rowClicked)="rowClicked.emit($event)">

      </ag-grid-angular>

    </div>

  `,

  styles: [`

    .custom-grid {
      width: 100%;
      height: 500px;

      border-radius: 16px;
      overflow: hidden;

      border: 1px solid #e5e7eb;
    }

    .ag-theme-alpine {
      --ag-font-size: 14px;
      --ag-font-family: Inter, sans-serif;

      --ag-header-background-color: #ffffff;
      --ag-border-color: #e5e7eb;
      --ag-row-border-color: #f1f5f9;
    }

    .ag-header-cell-label {
      font-weight: 700;
      color: #4b5563;
    }

    .ag-row {
      height: 70px !important;
      align-items: center;
    }

  `]
})
export class AppAgGridTableComponent {

  @Input() rowData: any[] = [];

  @Input() columnDefs: any[] = [];

  @Input() pagination: boolean = true;

  @Input() paginationPageSize: number = 10;

  @Input() rowSelection: 'single' | 'multiple' = 'single';

  @Output() cellClicked = new EventEmitter<any>();

  @Output() rowClicked = new EventEmitter<any>();

  gridApi: any;

  defaultColDef = {
    sortable: true,
    filter: true,
    floatingFilter: false,
    resizable: true
  };

  onGridReady(params: any): void {
    this.gridApi = params.api;
    params.api.sizeColumnsToFit();
  }

}