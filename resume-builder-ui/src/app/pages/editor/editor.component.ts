import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { ResumeService } from '../../core/services/resume.service';
import { EditorStateService } from '../../core/services/editor-state.service';
import { ConfigService } from '../../core/services/config.service';

import { EditorToolbar } from '../../components/editor/editor-toolbar/editor-toolbar';
import { EditorSidebar } from '../../components/editor/editor-sidebar/editor-sidebar';
import { EditorForms } from '../../components/editor/editor-forms/editor-forms';
import { EditorPreview } from '../../components/editor/editor-preview/editor-preview';
import { ContextMenuComponent } from '../../components/shared/ui/context-menu/context-menu';
import { ContextMenuService, ContextMenuItem } from '../../core/services/context-menu.service';
import { HostListener } from '@angular/core';

@Component({
  selector: 'app-editor',
  standalone: true,
  imports: [
    CommonModule,
    EditorToolbar,
    EditorSidebar,
    EditorForms,
    EditorPreview,
    ContextMenuComponent
  ],
  templateUrl: './editor.component.html',
  styleUrl: './editor.component.scss'
})
export class EditorComponent implements OnInit {
  loading = signal(true);

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private resumeService: ResumeService,
    public editor: EditorStateService,
    public config: ConfigService,
    private contextMenuService: ContextMenuService
  ) {}

  @HostListener('contextmenu', ['$event'])
  onContextMenu(event: MouseEvent) {
    // If clicking on specific elements that have their own context menus, they should stop propagation
    // This is the fallback for the canvas/empty space
    const items: ContextMenuItem[] = [
      { label: 'Save Resume', icon: 'save', action: () => this.editor.saveResume(), disabled: this.editor.saveStatus() === 'saved' || this.editor.saveStatus() === 'saving' },
      { divider: true },
      { label: 'Undo', icon: 'undo', action: () => this.editor.undo(), disabled: !this.editor.canUndo() },
      { label: 'Redo', icon: 'redo', action: () => this.editor.redo(), disabled: !this.editor.canRedo() },
      { divider: true },
      { label: 'Zoom In', icon: 'zoom_in', action: () => this.editor.setZoom(this.editor.zoomLevel() + 10) },
      { label: 'Zoom Out', icon: 'zoom_out', action: () => this.editor.setZoom(this.editor.zoomLevel() - 10) },
      { divider: true },
      { label: 'Download PDF', icon: 'download', action: () => { /* find toolbar component and trigger it or move logic to a service */ } }
    ];

    this.contextMenuService.open(event, items);
  }

  @HostListener('click')
  onClick() {
    this.contextMenuService.close();
  }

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
}
