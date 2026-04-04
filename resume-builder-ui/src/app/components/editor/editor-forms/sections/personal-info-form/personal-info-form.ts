import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Section } from '../../../../../models/resume.model';
import { EditorStateService } from '../../../../../core/services/editor-state.service';
import { FormInputComponent } from '../../../../shared/ui/form-input/form-input';

@Component({
  selector: 'app-personal-info-form',
  standalone: true,
  imports: [CommonModule, FormInputComponent],
  template: `
    <div class="form-fields">
      @for (field of fields; track field.key) {
        <app-form-input 
          [label]="field.label" 
          [type]="field.type" 
          [value]="section.data[field.key] || ''"
          (valueChange)="updateField(field.key, $event)"
        ></app-form-input>
      }
    </div>
  `,
  styleUrls: ['./personal-info-form.scss']
})
export class PersonalInfoFormComponent {
  @Input() section!: Section;

  fields = [
    {key:'fullName',label:'Full Name',type:'text'},
    {key:'jobTitle',label:'Job Title',type:'text'},
    {key:'email',label:'Email',type:'email'},
    {key:'phone',label:'Phone',type:'tel'},
    {key:'location',label:'Location',type:'text'},
    {key:'linkedin',label:'LinkedIn URL',type:'url'},
    {key:'website',label:'Website',type:'url'}
  ];

  constructor(private editor: EditorStateService) {}

  updateField(field: string, value: string): void {
    this.editor.updateSection(this.section.id, { [field]: value });
  }
}
