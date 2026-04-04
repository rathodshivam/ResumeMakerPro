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

@Component({
  selector: 'app-editor',
  standalone: true,
  imports: [
    CommonModule,
    EditorToolbar,
    EditorSidebar,
    EditorForms,
    EditorPreview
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
    public config: ConfigService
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
}
