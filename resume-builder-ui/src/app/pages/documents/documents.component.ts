import { Component, OnInit, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ResumeService } from '../../core/services/resume.service';
import { AuthService } from '../../core/services/auth.service';
import { Resume } from '../../models/resume.model';

@Component({
  selector: 'app-documents',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './documents.component.html',
  styleUrl: './documents.component.scss'
})
export class DocumentsComponent implements OnInit {
  resumes = signal<Resume[]>([]);
  loading = signal(true);
  searchQuery = '';

  constructor(
    private resumeService: ResumeService,
    public auth: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadResumes();
  }

  loadResumes(): void {
    this.loading.set(true);
    this.resumeService.getResumes().subscribe({
      next: (resumes) => {
        this.resumes.set(resumes);
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }

  editResume(id: string): void {
    this.router.navigate(['/editor', id]);
  }

  duplicateResume(id: string, event: Event): void {
    event.stopPropagation();
    this.resumeService.duplicateResume(id).subscribe({
      next: () => this.loadResumes()
    });
  }

  deleteResume(id: string, event: Event): void {
    event.stopPropagation();
    if (confirm('Delete this resume? This cannot be undone.')) {
      this.resumeService.deleteResume(id).subscribe({
        next: () => this.loadResumes()
      });
    }
  }

  formatDate(dateStr?: string): string {
    if (!dateStr) return '';
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short', day: 'numeric', year: 'numeric'
    });
  }

  getTemplateName(id: string): string {
    const names: Record<string, string> = {
      classic: 'Classic', modern: 'Modern', minimal: 'Minimal',
      creative: 'Creative', professional: 'Professional', executive: 'Executive'
    };
    return names[id] || id;
  }

  getTemplateColor(id: string): string {
    const colors: Record<string, string> = {
      classic: '#3b82f6', modern: '#8b5cf6', minimal: '#6366f1',
      creative: '#ec4899', professional: '#0ea5e9', executive: '#f59e0b'
    };
    return colors[id] || '#6366f1';
  }
}
