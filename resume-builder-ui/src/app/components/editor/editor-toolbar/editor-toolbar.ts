import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { EditorStateService } from '../../../core/services/editor-state.service';
import { ResumeService } from '../../../core/services/resume.service';
import { ConfigService } from '../../../core/services/config.service';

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
    const previewEl = document.getElementById('resume-preview-content');
    if (!previewEl) return;

    import('html2canvas').then(({ default: html2canvas }) => {
      import('jspdf').then(({ jsPDF }) => {
        html2canvas(previewEl, { scale: 2, useCORS: true }).then(canvas => {
          const imgData = canvas.toDataURL('image/png');
          const pdf = new jsPDF('p', 'mm', 'a4');
          const pdfWidth = pdf.internal.pageSize.getWidth();
          const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
          pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
          const name = this.editor.currentResume()?.name || 'resume';
          pdf.save(`${name}.pdf`);
        });
      });
    });
  }
}
