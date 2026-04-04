import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CdkDragDrop, DragDropModule, moveItemInArray } from '@angular/cdk/drag-drop';
import { EditorStateService } from '../../../core/services/editor-state.service';
import { ConfigService } from '../../../core/services/config.service';
import { Section, SECTION_DEFINITIONS, DesignSettings } from '../../../models/resume.model';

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
    private router: Router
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
    const id = crypto.randomUUID();
    const title = type === 'custom' ? (this.customSectionName || 'Custom Section') : 
                (titleStr || this.sectionDefs.find(d => d.type === type)?.title || 'New Section');
    
    this.editor.addSection({ id, type, title, order: this.editor.sections().length, data: {}, visible: true });
    
    if (type === 'custom') {
      this.customSectionName = '';
    }
    
    this.editor.setSidebarTab('sections');
    this.editor.selectSection(id);
    this.editor.sidebarCollapsed.set(false);
    this.editor.formsPanelCollapsed.set(false);
  }

  onDrop(event: CdkDragDrop<Section[]>): void {
    const sections = [...this.editor.sections()];
    moveItemInArray(sections, event.previousIndex, event.currentIndex);
    this.editor.reorderSections(sections.map(s => s.id));
  }

  toggleVisibility(section: Section): void {
    this.editor.toggleSectionVisibility(section.id);
  }

  removeSection(id: string, event?: Event): void {
    if (event) event.stopPropagation();
    if (confirm('Are you sure you want to delete this section?')) {
      this.editor.removeSection(id);
    }
  }
  
  selectSection(section: Section): void {
    this.editor.selectSection(section.id);
    this.editor.sidebarCollapsed.set(false);
    this.editor.formsPanelCollapsed.set(false);
  }
}
