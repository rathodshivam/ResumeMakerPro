import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CdkDragDrop, DragDropModule, moveItemInArray } from '@angular/cdk/drag-drop';
import { EditorStateService } from '../../../core/services/editor-state.service';
import { ConfigService } from '../../../core/services/config.service';
import { Section, SECTION_DEFINITIONS, DesignSettings } from '../../../models/resume.model';
import { ToastService } from '../../../core/services/toast.service';

import { Router } from '@angular/router';

@Component({
  selector: 'app-editor-sidebar',
  standalone: true,
  imports: [CommonModule, FormsModule, DragDropModule],
  templateUrl: './editor-sidebar.html',
  styleUrl: './editor-sidebar.scss'
})
export class EditorSidebar {
  sectionDefs = SECTION_DEFINITIONS;
  customSectionName = '';

  constructor(
    public editor: EditorStateService,
    public config: ConfigService,
    private router: Router,
    private toast: ToastService
  ) {}

  setTab(tab: string): void {
    if (this.editor.sidebarTab() === tab) {
      this.editor.sidebarCollapsed.set(!this.editor.sidebarCollapsed());
    } else {
      this.editor.setSidebarTab(tab);
      this.editor.sidebarCollapsed.set(false);
      if (tab !== 'sections') {
        this.editor.selectSection(null);
      } else {
        this.editor.formsPanelCollapsed.set(false);
      }
    }
  }

  updateDesign(field: keyof DesignSettings, value: any): void {
    const current = this.editor.design();
    this.editor.updateDesign({ ...current, [field]: value });
  }

  updateMargin(axis: 'horizontal' | 'vertical', value: number): void {
    const current = this.editor.design();
    const newMargins = { ...current.margins };
    
    if (axis === 'horizontal') {
      newMargins.left = value;
      newMargins.right = value;
    } else {
      newMargins.top = value;
      newMargins.bottom = value;
    }
    
    this.editor.updateDesign({
      ...current,
      margins: newMargins
    });
  }

  setColorScheme(preset: any): void {
    const current = this.editor.design();
    this.editor.updateDesign({
      ...current,
      primaryColor: preset.primary,
      secondaryColor: preset.secondary
    });
  }

  switchTemplate(id: string): void {
    this.editor.setTemplate(id);
  }

  goToDocuments(): void {
    this.router.navigate(['/documents']);
  }

  addSection(type: string, titleStr?: string): void {
    if (this.hasSection(type)) {
      this.toast.show(`The "${titleStr}" section is already in your resume. Only generic "Custom Sections" can be duplicated.`, 'warn', 5000);
      return;
    }

    const id = crypto.randomUUID();
    const title = type === 'custom' ? (this.customSectionName || 'Custom Section') : 
                (titleStr || this.sectionDefs.find(d => d.type === type)?.title || 'New Section');
    
    this.editor.addSection({ id, type, title, order: this.editor.sections().length, data: {}, visible: true });
    
    if (type === 'custom') {
      this.customSectionName = '';
      this.toast.show('Custom section added successfully!', 'success');
    }
    
    this.editor.setSidebarTab('sections');
    this.editor.selectSection(id);
    this.editor.sidebarCollapsed.set(false);
    this.editor.formsPanelCollapsed.set(false);
  }

  hasSection(type: string): boolean {
    if (type === 'custom') return false;
    return this.editor.sections().some(s => s.type === type);
  }

  onDrop(event: CdkDragDrop<Section[]>): void {
    const sections = [...this.editor.sections()];
    moveItemInArray(sections, event.previousIndex, event.currentIndex);
    this.editor.reorderSections(sections.map(s => s.id));
  }

  toggleVisibility(section: Section): void {
    this.editor.toggleSectionVisibility(section.id);
    if (!section.visible) {
       this.toast.show(`"${section.title}" is now visible on the canvas.`, 'info', 2000);
    } else {
       this.toast.show(`"${section.title}" is hidden from the canvas.`, 'info', 2000);
    }
  }

  removeSection(id: string, event?: Event): void {
    if (event) event.stopPropagation();
    this.editor.removeSection(id);
    this.toast.show('Section successfully deleted. You can undo this action via the toolbar.', 'success', 4000);
  }
  
  selectSection(section: Section): void {
    this.editor.selectSection(section.id);
    this.editor.sidebarCollapsed.set(false);
    this.editor.formsPanelCollapsed.set(false);
  }
}
