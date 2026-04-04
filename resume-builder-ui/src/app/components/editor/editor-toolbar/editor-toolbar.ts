import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { EditorStateService } from '../../../core/services/editor-state.service';
import { ResumeService } from '../../../core/services/resume.service';
import { ConfigService } from '../../../core/services/config.service';
import { ThemeService } from '../../../core/services/theme.service';

@Component({
  selector: 'app-editor-toolbar',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './editor-toolbar.html',
  styleUrl: './editor-toolbar.scss'
})
export class EditorToolbar {
  saveTimer: any = null;

  constructor(
    public editor: EditorStateService,
    private resumeService: ResumeService,
    private configService: ConfigService,
    public themeService: ThemeService,
    private router: Router
  ) {}

  triggerSave(): void {
    if (this.saveTimer) clearTimeout(this.saveTimer);
    this.saveTimer = setTimeout(() => this.editor.saveResume(), 1500);
  }

  forceSave(): void {
    this.editor.saveResume();
  }

  onNameChange(name: string): void {
    this.editor.updateResumeName(name);
    this.triggerSave();
  }

  zoomIn(): void {
    this.editor.setZoom(this.editor.zoomLevel() + 10);
  }

  zoomOut(): void {
    this.editor.setZoom(this.editor.zoomLevel() - 10);
  }

  duplicateResume(): void {
    const resume = this.editor.currentResume();
    if (!resume?.id) return;
    this.resumeService.duplicateResume(resume.id).subscribe({
      next: (newResume) => this.router.navigate(['/editor', newResume.id])
    });
  }

  downloadPdf(): void {
    // Only allow if feature flag is true
    if (!this.configService.config().features.pdfExport) {
      alert('PDF Export is a premium feature.');
      return;
    }

    // target all dynamically generated independent A4 page nodes
    const pages = Array.from(document.querySelectorAll('.resume-paper[id^="resume-preview-content-"]')) as HTMLElement[];
    if (!pages.length) return;

    // Temporarily strip CSS zoom! HTML2Canvas has critical matrix engine bugs that cause text-overlap if zoom != 1
    const previewContainer = document.querySelector('.preview-container') as HTMLElement;
    const originalZoom = previewContainer ? previewContainer.style.zoom : '1';
    if (previewContainer) {
      previewContainer.style.zoom = '1';
    }

    import('html2canvas').then(({ default: html2canvas }) => {
      import('jspdf').then(async ({ jsPDF }) => {
        const pdf = new jsPDF('p', 'mm', 'a4');
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = pdf.internal.pageSize.getHeight();

        for (let i = 0; i < pages.length; i++) {
          const pageEl = pages[i];
          const canvas = await html2canvas(pageEl, { scale: 2, useCORS: true, logging: false });
          const imgData = canvas.toDataURL('image/png', 1.0);
          
          if (i > 0) {
            pdf.addPage();
          }
          
          pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
        }

        // Restore user's UI layout zoom instantly
        if (previewContainer) {
          previewContainer.style.zoom = originalZoom;
        }
        
        const name = this.editor.currentResume()?.name || 'resume';
        pdf.save(`${name}.pdf`);
      }).catch(err => {
        console.error('Failed to load jsPDF', err);
        if (previewContainer) previewContainer.style.zoom = originalZoom;
      });
    }).catch(err => {
      console.error('Failed to load HTML2Canvas', err);
      if (previewContainer) previewContainer.style.zoom = originalZoom;
    });
  }
}
