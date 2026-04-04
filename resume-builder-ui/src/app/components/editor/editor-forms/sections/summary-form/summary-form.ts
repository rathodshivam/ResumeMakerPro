import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Section } from '../../../../../models/resume.model';
import { EditorStateService } from '../../../../../core/services/editor-state.service';
import { FormTextareaComponent } from '../../../../shared/ui/form-textarea/form-textarea';

@Component({
  selector: 'app-summary-form',
  standalone: true,
  imports: [CommonModule, FormTextareaComponent],
  template: `
    <div class="form-fields">
      <app-form-textarea 
        label="Professional Summary" 
        [rows]="6" 
        [value]="section.data['text'] || ''"
        placeholder="Write a compelling summary..."
        (valueChange)="updateData($event)"
      ></app-form-textarea>
    </div>
  `,
  styleUrls: ['./summary-form.scss']
})
export class SummaryFormComponent {
  @Input() section!: Section;

  constructor(private editor: EditorStateService) {}

  updateData(text: string): void {
    this.editor.updateSection(this.section.id, { text });
  }
}
