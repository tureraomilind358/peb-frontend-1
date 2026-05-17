import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-loading',
  template: `
    <div class="overlay" *ngIf="isLoading">
      <div class="loader-box">

        <mat-progress-spinner
          [diameter]="size"
          [strokeWidth]="4"
          mode="indeterminate">
        </mat-progress-spinner>

        <p class="message" *ngIf="message">{{ message }}</p>

      </div>
    </div>
  `,
  styles: [`
    .overlay {
      position: fixed;
      inset: 0;
      background: rgba(0,0,0,0.35);
      display: flex;
      justify-content: center;
      align-items: center;
      z-index: 9999;
    }

    .loader-box {
      background: #fff;
      padding: 25px 35px;
      border-radius: 12px;
      text-align: center;
      box-shadow: 0 4px 20px rgba(0,0,0,0.2);
    }

    .message {
      margin-top: 12px;
      font-size: 14px;
      color: #555;
    }
  `]
})
export class LoadingComponent {
  @Input() isLoading: boolean = false;
  @Input() message: string = 'Loading...';
  @Input() size: number = 50;
}