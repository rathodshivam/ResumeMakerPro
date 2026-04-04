import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Section } from '../../../../../models/resume.model';
import { EditorStateService } from '../../../../../core/services/editor-state.service';
import { FormInputComponent } from '../../../../shared/ui/form-input/form-input';
import { FormSelectComponent } from '../../../../shared/ui/form-select/form-select';

@Component({
  selector: 'app-skills-form',
  standalone: true,
  imports: [CommonModule, FormInputComponent, FormSelectComponent],
  template: `
    <div class="entries-form">
      @for (entry of section.data['entries'] || []; track $index; let i = $index) {
      <div class="skill-row">
        <app-form-input 
          class="skill-name"
          [value]="entry.name || ''"
          placeholder="Skill name"
          (valueChange)="updateEntry(entry.id || i.toString(), 'name', $event)"
        ></app-form-input>
        
        <app-form-select
          [options]="skillLevels"
          [value]="entry.level || 'Intermediate'"
          (valueChange)="updateEntry(entry.id || i.toString(), 'level', $event)"
        ></app-form-select>
        
        <button class="icon-btn danger" (click)="removeEntry(entry.id || i.toString())">
          <span class="material-icons">close</span>
        </button>
      </div>
      }
      <button class="add-entry-btn" (click)="addEntry()">
        <span class="material-icons">add</span>
        Add Skill
      </button>
    </div>
  `,
  styleUrls: ['./skills-form.scss']
})
export class SkillsFormComponent {
  @Input() section!: Section;
  skillLevels = ['Beginner', 'Intermediate', 'Advanced', 'Expert'];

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
