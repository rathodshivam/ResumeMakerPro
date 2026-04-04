import { Injectable, signal } from '@angular/core';

export interface ToastMessage {
  id: string;
  message: string;
  type: 'info' | 'success' | 'warn' | 'error';
  duration: number;
}

@Injectable({
  providedIn: 'root'
})
export class ToastService {
  toasts = signal<ToastMessage[]>([]);

  show(message: string, type: 'info' | 'success' | 'warn' | 'error' = 'info', duration: number = 4000): void {
    const id = crypto.randomUUID();
    const current = this.toasts();
    this.toasts.set([...current, { id, message, type, duration }]);

    setTimeout(() => {
      this.remove(id);
    }, duration);
  }

  remove(id: string): void {
    this.toasts.set(this.toasts().filter(t => t.id !== id));
  }
}
