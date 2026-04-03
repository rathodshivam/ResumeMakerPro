import { Component, OnInit, signal, computed } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CdkDragDrop, DragDropModule, moveItemInArray } from '@angular/cdk/drag-drop';
import { ResumeService } from '../../core/services/resume.service';
import { EditorStateService } from '../../core/services/editor-state.service';
import { Section, SECTION_DEFINITIONS, DEFAULT_DESIGN, DesignSettings } from '../../models/resume.model';

@Component({
  selector: 'app-editor',
  standalone: true,
  imports: [FormsModule, DragDropModule],
  templateUrl: './editor.component.html',
  styleUrl: './editor.component.scss'
})
export class EditorComponent implements OnInit {
  loading = signal(true);
  saving = signal(false);
  saveTimer: any = null;
  sectionDefs = SECTION_DEFINITIONS;
  customSectionName = '';

  // Color preset palettes
  colorPresets = [
    { name: 'Indigo', primary: '#4f46e5', secondary: '#1e1b4b' },
    { name: 'Blue', primary: '#2563eb', secondary: '#1e3a5f' },
    { name: 'Emerald', primary: '#059669', secondary: '#064e3b' },
    { name: 'Rose', primary: '#e11d48', secondary: '#4c0519' },
    { name: 'Purple', primary: '#7c3aed', secondary: '#2e1065' },
    { name: 'Amber', primary: '#d97706', secondary: '#451a03' },
    { name: 'Teal', primary: '#0d9488', secondary: '#134e4a' },
    { name: 'Slate', primary: '#475569', secondary: '#0f172a' },
  ];

  fontOptions = [
    'Inter', 'Roboto', 'Lato', 'Open Sans', 'Merriweather',
    'Playfair Display', 'Montserrat', 'Raleway', 'Source Sans Pro', 'Nunito'
  ];

  templates = [
    { id: 'classic', name: 'Classic', color: '#3b82f6' },
    { id: 'modern', name: 'Modern', color: '#8b5cf6' },
    { id: 'minimal', name: 'Minimal', color: '#6366f1' },
    { id: 'creative', name: 'Creative', color: '#ec4899' },
    { id: 'professional', name: 'Professional', color: '#0ea5e9' },
    { id: 'executive', name: 'Executive', color: '#f59e0b' }
  ];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private resumeService: ResumeService,
    public editor: EditorStateService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.resumeService.getResume(id).subscribe({
        next: (resume) => {
          this.editor.setResume(resume);
          this.loading.set(false);
        },
        error: () => {
          this.router.navigate(['/documents']);
        }
      });
    }
  }

  // Auto-save with debounce
  triggerSave(): void {
    if (this.saveTimer) clearTimeout(this.saveTimer);
    this.saveTimer = setTimeout(() => this.save(), 1500);
  }

  save(): void {
    const resume = this.editor.currentResume();
    if (!resume?.id) return;
    this.saving.set(true);
    this.resumeService.updateResume(resume.id, {
      name: resume.name,
      templateId: resume.templateId,
      design: resume.design,
      sections: resume.sections
    }).subscribe({
      next: () => this.saving.set(false),
      error: () => this.saving.set(false)
    });
  }

  // Toolbar actions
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
    // Client-side PDF export using html2canvas + jspdf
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

  // Sidebar tab actions
  setTab(tab: string): void {
    this.editor.setSidebarTab(tab);
    if (tab !== 'sections') {
      this.editor.selectSection(null);
    }
  }

  // Section actions
  selectSection(section: Section): void {
    this.editor.selectSection(section.id);
  }

  toggleVisibility(section: Section): void {
    this.editor.toggleSectionVisibility(section.id);
    this.triggerSave();
  }

  removeSection(sectionId: string, event: Event): void {
    event.stopPropagation();
    this.editor.removeSection(sectionId);
    this.triggerSave();
  }

  addSection(type: string, title: string): void {
    const id = crypto.randomUUID();
    const def = this.sectionDefs.find(d => d.type === type);
    const section: Section = {
      id,
      type,
      title: type === 'custom' ? this.customSectionName || 'Custom Section' : title,
      order: 0,
      visible: true,
      data: def?.defaultData || { entries: [] }
    };
    this.editor.addSection(section);
    this.editor.selectSection(id);
    this.customSectionName = '';
    this.triggerSave();
  }

  // Drag & drop reorder
  onDrop(event: CdkDragDrop<Section[]>): void {
    const sections = [...this.editor.sections()];
    moveItemInArray(sections, event.previousIndex, event.currentIndex);
    const ids = sections.map(s => s.id);
    this.editor.reorderSections(ids);
    this.triggerSave();
  }

  // Design changes
  setColorScheme(preset: { primary: string; secondary: string }): void {
    this.editor.updateDesign({
      primaryColor: preset.primary,
      secondaryColor: preset.secondary
    });
    this.triggerSave();
  }

  onDesignChange(field: string, value: any): void {
    this.editor.updateDesign({ [field]: value });
    this.triggerSave();
  }

  // Template switch
  switchTemplate(templateId: string): void {
    this.editor.setTemplate(templateId);
    this.triggerSave();
  }

  // Form data updates
  updateSectionData(sectionId: string, data: Record<string, any>): void {
    this.editor.updateSection(sectionId, data);
    this.triggerSave();
  }

  updatePersonalField(sectionId: string, field: string, value: any): void {
    this.updateSectionData(sectionId, { [field]: value });
  }

  updateSectionTitle(sectionId: string, title: string): void {
    this.editor.updateSectionTitle(sectionId, title);
    this.triggerSave();
  }

  // Experience/Education entry management
  addEntry(sectionId: string): void {
    const section = this.editor.sections().find(s => s.id === sectionId);
    if (!section) return;
    const entries = [...(section.data['entries'] || [])];
    entries.push({ id: crypto.randomUUID() });
    this.updateSectionData(sectionId, { entries });
  }

  removeEntry(sectionId: string, entryId: string): void {
    const section = this.editor.sections().find(s => s.id === sectionId);
    if (!section) return;
    const entries = (section.data['entries'] || []).filter((e: any) => e.id !== entryId);
    this.updateSectionData(sectionId, { entries });
  }

  updateEntry(sectionId: string, entryId: string, field: string, value: any): void {
    const section = this.editor.sections().find(s => s.id === sectionId);
    if (!section) return;
    const entries = (section.data['entries'] || []).map((e: any) =>
      e.id === entryId ? { ...e, [field]: value } : e
    );
    this.updateSectionData(sectionId, { entries });
  }

  getSelectedSectionData(): Section | null {
    const id = this.editor.selectedSection();
    if (!id) return null;
    return this.editor.sections().find(s => s.id === id) || null;
  }

  goToDocuments(): void {
    this.save();
    this.router.navigate(['/documents']);
  }

  // Skill level options
  skillLevels = ['beginner', 'intermediate', 'advanced', 'expert'];
}
