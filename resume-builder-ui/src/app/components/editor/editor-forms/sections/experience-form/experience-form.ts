import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Section } from '../../../../../models/resume.model';
import { EditorStateService } from '../../../../../core/services/editor-state.service';
import { FormInputComponent } from '../../../../shared/ui/form-input/form-input';
import { FormTextareaComponent } from '../../../../shared/ui/form-textarea/form-textarea';
import { FormDatepickerComponent } from '../../../../shared/ui/form-datepicker/form-datepicker';
import { FormCheckboxComponent } from '../../../../shared/ui/form-checkbox/form-checkbox';

@Component({
  selector: 'app-experience-form',
  standalone: true,
  imports: [CommonModule, FormInputComponent, FormTextareaComponent, FormDatepickerComponent, FormCheckboxComponent],
  template: `
    <div class="entries-form">
      @for (entry of section.data['entries'] || []; track entry.id; let i = $index) {
      <div class="entry-card">
        <div class="entry-header">
          <span class="entry-number">{{ i + 1 }}</span>
          <button class="icon-btn danger" (click)="removeEntry(entry.id)">
            <span class="material-icons">close</span>
          </button>
        </div>
        
        @for (field of [{key:'jobTitle',label:'Job Title'},{key:'company',label:'Company'},{key:'location',label:'Location'}]; track field.key) {
           <app-form-input 
             [label]="field.label" 
             [value]="entry[field.key] || ''"
             (valueChange)="updateEntry(entry.id, field.key, $event)"
           ></app-form-input>
        }

        <div class="field-row">
          <app-form-datepicker
            label="Start Date"
            [value]="parseDate(entry.startDate)"
            [max]="getMaxStartDate(entry.endDate, entry.current)"
            (valueChange)="onDateChange(entry.id, 'startDate', $event)"
          ></app-form-datepicker>

          <app-form-datepicker
            label="End Date"
            [value]="parseDate(entry.endDate)"
            [disabled]="entry.current"
            [min]="parseDate(entry.startDate)"
            [max]="today"
            (valueChange)="onDateChange(entry.id, 'endDate', $event)"
          ></app-form-datepicker>
        </div>

        <app-form-checkbox
          label="Currently working here"
          [checked]="entry.current"
          (checkedChange)="updateEntry(entry.id, 'current', $event)"
        ></app-form-checkbox>

        <app-form-textarea
          label="Description"
          [rows]="4"
          [value]="entry.description || ''"
          placeholder="Describe your responsibilities and achievements..."
          (valueChange)="updateEntry(entry.id, 'description', $event)"
        ></app-form-textarea>
      </div>
      }
      <button class="add-entry-btn" (click)="addEntry()">
        <span class="material-icons">add</span>
        Add Experience
      </button>
    </div>
  `,
  styleUrls: ['./experience-form.scss']
})
export class ExperienceFormComponent {
  @Input() section!: Section;
  today = new Date();

  constructor(private editor: EditorStateService) {}

  addEntry(): void {
    const entries = [...(this.section.data['entries'] || [])];
    entries.push({ id: crypto.randomUUID() });
    this.editor.updateSection(this.section.id, { entries });
  }

  removeEntry(entryId: string): void {
    const entries = (this.section.data['entries'] || []).filter((e: any) => e.id !== entryId && e !== entryId);
    this.editor.updateSection(this.section.id, { entries });
  }

  updateEntry(entryId: string, field: string, value: any): void {
    const entries = (this.section.data['entries'] || []).map((e: any) => {
      if (e.id === entryId || e === entryId) {
        if (field === 'current' && value === true) {
          return { ...e, [field]: value, endDate: '' };
        }
        return { ...e, [field]: value };
      }
      return e;
    });
    this.editor.updateSection(this.section.id, { entries });
  }

  parseDate(dateString: string | undefined): Date | null {
    if (!dateString) return null;
    const date = new Date(dateString);
    return isNaN(date.getTime()) ? null : date;
  }

  getMaxStartDate(endDateString?: string, current?: boolean): Date {
    if (current || !endDateString) return this.today;
    const endDate = this.parseDate(endDateString);
    if (endDate && endDate < this.today) {
      return endDate;
    }
    return this.today;
  }

  onDateChange(entryId: string, field: string, date: Date | null) {
    if (!date) {
      this.updateEntry(entryId, field, '');
      return;
    }
    const formatted = date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
    this.updateEntry(entryId, field, formatted);
  }
}
