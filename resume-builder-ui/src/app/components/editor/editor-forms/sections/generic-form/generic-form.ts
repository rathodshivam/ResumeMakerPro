import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Section } from '../../../../../models/resume.model';
import { EditorStateService } from '../../../../../core/services/editor-state.service';
import { FormInputComponent } from '../../../../shared/ui/form-input/form-input';
import { FormTextareaComponent } from '../../../../shared/ui/form-textarea/form-textarea';

@Component({
  selector: 'app-generic-form',
  standalone: true,
  imports: [CommonModule, FormInputComponent, FormTextareaComponent],
  template: `
    <div class="entries-form">
      @for (entry of section.data['entries'] || []; track $index; let i = $index) {
      <div class="entry-card">
        <div class="entry-header">
          <span class="entry-number">{{ i + 1 }}</span>
          <button class="icon-btn danger" (click)="removeEntry(entry.id || i.toString())">
            <span class="material-icons">close</span>
          </button>
        </div>
        
        <app-form-input 
          label="Title"
          [value]="entry.title || ''"
          placeholder="E.g., Project Name, Certificate Name"
          (valueChange)="updateEntry(entry.id || i.toString(), 'title', $event)"
        ></app-form-input>

        <app-form-input 
          label="Subtitle / Role"
          [value]="entry.subtitle || ''"
          placeholder="Subtitle"
          (valueChange)="updateEntry(entry.id || i.toString(), 'subtitle', $event)"
        ></app-form-input>

        <app-form-input 
          label="Date / Year"
          [value]="entry.date || ''"
          placeholder="E.g., 2023, Jan 2023 - Present"
          (valueChange)="updateEntry(entry.id || i.toString(), 'date', $event)"
        ></app-form-input>

        <app-form-textarea
          label="Description"
          [rows]="3"
          [value]="entry.description || ''"
          placeholder="Details..."
          (valueChange)="updateEntry(entry.id || i.toString(), 'description', $event)"
        ></app-form-textarea>
      </div>
      }
      <button class="add-entry-btn" (click)="addEntry()">
        <span class="material-icons">add</span>
        Add Item
      </button>
    </div>
  `,
  styleUrls: ['./generic-form.scss']
})
export class GenericFormComponent {
  @Input() section!: Section;

  constructor(private editor: EditorStateService) {}

  addEntry(): void {
    const entries = [...(this.section.data['entries'] || [])];
    entries.push({ id: crypto.randomUUID() });
    this.editor.updateSection(this.section.id, { entries });
  }

  removeEntry(entryId: string): void {
    const entries = (this.section.data['entries'] || []).filter((e: any, i: number) => e.id !== entryId && i.toString() !== entryId);
    this.editor.updateSection(this.section.id, { entries });
  }

  updateEntry(entryId: string, field: string, value: any): void {
    const entries = (this.section.data['entries'] || []).map((e: any, i: number) => {
      if (e.id === entryId || i.toString() === entryId) {
        return { ...e, [field]: value };
      }
      return e;
    });
    this.editor.updateSection(this.section.id, { entries });
  }
}
