import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { ThemeService } from '../../core/services/theme.service';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './landing.component.html',
  styleUrl: './landing.component.scss'
})
export class LandingComponent {
  features = [
    { icon: 'auto_awesome', title: 'Smart Templates', desc: '6 professionally designed templates that adapt to your content' },
    { icon: 'bolt', title: 'Quick Import', desc: 'Import from LinkedIn, Naukri, or upload your existing resume' },
    { icon: 'palette', title: 'Full Customization', desc: 'Colors, fonts, spacing — make it uniquely yours' },
    { icon: 'download', title: 'PDF Export', desc: 'Download your polished resume as a print-ready PDF' },
    { icon: 'edit_note', title: 'Live Preview', desc: 'See changes in real-time as you edit your resume' },
    { icon: 'folder_copy', title: 'Multi-Document', desc: 'Create and manage multiple resumes for different roles' }
  ];

  constructor(
    public auth: AuthService, 
    public themeService: ThemeService, // injected theme service
    private router: Router
  ) {}

  getStarted(): void {
    if (this.auth.isAuthenticated()) {
      this.router.navigate(['/create']);
    } else {
      this.router.navigate(['/auth/register']);
    }
  }

  goToDocuments(): void {
    this.router.navigate(['/documents']);
  }
}
