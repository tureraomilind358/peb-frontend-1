import { Component, Input } from '@angular/core';
import { FormControl } from '@angular/forms';

@Component({
  selector: 'app-file-input',
  template: `
    <div class="file-container" [ngClass]="layout">

      <label class="label">{{ label }}</label>

      <div class="file-box" (click)="fileInput.click()">

        <input
          #fileInput
          type="file"
          [accept]="accept"
          (change)="onFileChange($event)"
          hidden
        />

        <div class="file-content">
          <span *ngIf="!fileName">📁 Choose file</span>
          <span *ngIf="fileName">{{ fileName }}</span>
        </div>

      </div>

      <!-- Error -->
      <div class="error" *ngIf="control.touched && control.invalid">
        <span *ngIf="control.errors?.['required']">
          {{ label }} is required
        </span>
      </div>

    </div>
  `,
  styles: [`
    .file-container {
      display: flex;
      margin-bottom: 16px;
      width: 100%;
    }

    .file-container.column {
      flex-direction: column;
    }

    .file-container.row {
      flex-direction: row;
      align-items: center;
      gap: 10px;
    }

    .label {
      font-weight: 500;
      margin-bottom: 6px;
    }

    .row .label {
      width: 150px;
      margin-bottom: 0;
    }

    .file-box {
      border: 1px dashed #ccc;
      padding: 12px;
      border-radius: 8px;
      cursor: pointer;
      background: #fafafa;
      transition: 0.3s;
    }

    .file-box:hover {
      border-color: #3f51b5;
      background: #f5f7ff;
    }

    .file-content {
      font-size: 14px;
      color: #555;
    }

    .error {
      font-size: 12px;
      color: #f44336;
      margin-top: 4px;
    }
  `]
})
export class AppFileInputComponent {

  @Input() label!: string;
  @Input() control!: FormControl;
  @Input() accept: string = '*/*';
  @Input() layout: 'row' | 'column' = 'column';

  fileName: string = '';

  onFileChange(event: any) {
    const file = event.target.files[0];

    if (file) {
      this.fileName = file.name;
      this.control.setValue(file);
      this.control.markAsTouched();
    }
  }
}