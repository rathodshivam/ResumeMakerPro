import { Component, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-reset-password',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './reset-password.component.html'
})
export class ResetPasswordComponent implements OnInit {
  token = '';
  newPassword = '';
  newPasswordConfirm = '';
  loading = signal(false);
  success = signal(false);
  error = signal<string | null>(null);

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private authService: AuthService
  ) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.token = params['token'] || '';
      if (!this.token) {
        this.error.set('Invalid or missing reset token.');
      }
    });

    // Or from the path if they don't use query params
    if(!this.token && window.location.pathname.includes('/auth/reset-password')) {
        // Just empty token fallback
    }
  }

  onSubmit() {
    if (!this.newPassword || this.newPassword.length < 6) {
      this.error.set('Password must be at least 6 characters');
      return;
    }
    if (this.newPassword !== this.newPasswordConfirm) {
      this.error.set('Passwords do not match');
      return;
    }
    if (!this.token) {
        this.error.set('Please provide the token inside the Token field or link.');
        return;
    }

    this.loading.set(true);
    this.error.set(null);

    this.authService.resetPassword(this.token, this.newPassword).subscribe({
      next: () => {
        this.success.set(true);
        this.loading.set(false);
        setTimeout(() => this.router.navigate(['/auth/login']), 3000);
      },
      error: (err) => {
        this.error.set('Failed to reset password. The token might be expired or invalid.');
        this.loading.set(false);
      }
    });
  }
}
