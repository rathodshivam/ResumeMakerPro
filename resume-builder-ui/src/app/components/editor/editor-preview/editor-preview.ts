import { Component, effect, AfterViewChecked, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EditorStateService } from '../../../core/services/editor-state.service';
import { ConfigService } from '../../../core/services/config.service';
import { ContextMenuService, ContextMenuItem } from '../../../core/services/context-menu.service';
import { Section } from '../../../models/resume.model';

@Component({
  selector: 'app-editor-preview',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './editor-preview.html',
  styleUrl: './editor-preview.scss'
})
export class EditorPreview implements AfterViewChecked {
  pagedSections = signal<Section[][]>([[]]);
  private _paginationDirty = false;

  constructor(
    public editor: EditorStateService,
    public config: ConfigService,
    private contextMenu: ContextMenuService
  ) {
    effect(() => {
       const sections = this.editor.visibleSections();
       const design = this.editor.design();
       this._paginationDirty = true;
    });
  }

  ngAfterViewChecked(): void {
    if (this._paginationDirty) {
      this._paginationDirty = false;
      this.calculatePagination();
    }
  }

  calculatePagination(): void {
     const measureContainer = document.getElementById('measure-container');
     if (!measureContainer) return;

     const design = this.editor.design();
     const pageFormat = design.pageSize || 'a4';
     const pageSizeOptions = this.config.config().pageSizeOptions;
     const pageSize = pageSizeOptions.find(p => p.id === pageFormat) || pageSizeOptions[0];
     
     const availableHeight = pageSize.height - design.margins.top - design.margins.bottom;

     const pages: Section[][] = [[]];
     let currentPage = 0;
     let currentHeight = 0;

     const sectionNodes = Array.from(measureContainer.children) as HTMLElement[];
     const visibleSections = this.editor.visibleSections();

     sectionNodes.forEach((node, index) => {
       const section = visibleSections[index];
       if (!section) return;

       const style = window.getComputedStyle(node);
       const marginBottom = parseFloat(style.marginBottom) || 0;
       const marginTop = parseFloat(style.marginTop) || 0;
       // True payload height must capture all layout footprints the DOM assigns it
       const height = node.offsetHeight + marginBottom + marginTop;

       if (currentHeight + height > availableHeight && currentHeight > 0) {
         currentPage++;
         pages.push([]);
         currentHeight = 0;
       }

       pages[currentPage].push(section);
       currentHeight += height;
     });

     setTimeout(() => this.pagedSections.set(pages));
  }

  getPageWidth(): number {
    const design = this.editor.design();
    const pageFormat = design.pageSize || 'a4';
    const pageSizeOptions = this.config.config().pageSizeOptions;
    const pageSize = pageSizeOptions.find(p => p.id === pageFormat) || pageSizeOptions[0];
    return pageSize.width;
  }

  getPageHeight(): number {
    const design = this.editor.design();
    const pageFormat = design.pageSize || 'a4';
    const pageSizeOptions = this.config.config().pageSizeOptions;
    const pageSize = pageSizeOptions.find(p => p.id === pageFormat) || pageSizeOptions[0];
    return pageSize.height;
  }

  selectSection(section: Section): void {
    this.editor.selectSection(section.id);
    this.editor.sidebarCollapsed.set(false);
    this.editor.formsPanelCollapsed.set(false);
  }

  onContextMenu(event: MouseEvent, section: Section): void {
    const items: ContextMenuItem[] = [
      { label: `Edit ${section.title}`, icon: 'edit', action: () => this.selectSection(section) },
      { label: 'Copy to another Resume', icon: 'content_copy', action: () => this.copyToAnotherResume(section) },
      { divider: true },
      { label: 'Hide Section', icon: 'visibility_off', action: () => this.editor.toggleSectionVisibility(section.id) },
      { label: 'Delete Section', icon: 'delete', action: () => this.editor.removeSection(section.id), danger: true }
    ];

    this.contextMenu.open(event, items);
  }

  copyToAnotherResume(section: Section): void {
    console.log('Copying section:', section);
    // TODO: Open Dialog to select target resume
  }
}
