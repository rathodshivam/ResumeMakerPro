import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './forgot-password.component.html'
})
export class ForgotPasswordComponent {
  email = '';
  loading = signal(false);
  success = signal(false);
  error = signal<string | null>(null);

  constructor(private authService: AuthService) {}

  onSubmit() {
    if (!this.email) {
      this.error.set('Email is required');
      return;
    }
    
    this.loading.set(true);
    this.error.set(null);
    this.success.set(false);

    this.authService.forgotPassword(this.email).subscribe({
      next: () => {
        this.success.set(true);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set('Failed to send reset link. Please try again.');
        this.loading.set(false);
      }
    });
  }
}
