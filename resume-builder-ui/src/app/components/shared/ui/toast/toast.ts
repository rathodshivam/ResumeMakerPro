import { Component } from '@angular/core';
import { ToastService } from '../../../../core/services/toast.service';

@Component({
  selector: 'app-toast',
  standalone: true,
  template: `
    <div class="toast-container">
      @for (toast of toastService.toasts(); track toast.id) {
        <div class="toast-item" [class]="'toast-' + toast.type">
          @if (toast.type === 'info') { <span class="material-icons toast-icon">info</span> }
          @if (toast.type === 'success') { <span class="material-icons toast-icon">check_circle</span> }
          @if (toast.type === 'warn') { <span class="material-icons toast-icon">warning</span> }
          @if (toast.type === 'error') { <span class="material-icons toast-icon">error</span> }
          
          <span class="toast-message">{{ toast.message }}</span>
          
          <button class="toast-close" (click)="toastService.remove(toast.id)">
            <span class="material-icons">close</span>
          </button>
        </div>
      }
    </div>
  `,
  styleUrl: './toast.scss'
})
export class ToastComponent {
  constructor(public toastService: ToastService) {}
}
