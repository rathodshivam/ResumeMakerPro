import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EditorStateService } from '../../../core/services/editor-state.service';
import { Section } from '../../../models/resume.model';

import { PersonalInfoFormComponent } from './sections/personal-info-form/personal-info-form';
import { SummaryFormComponent } from './sections/summary-form/summary-form';
import { ExperienceFormComponent } from './sections/experience-form/experience-form';
import { EducationFormComponent } from './sections/education-form/education-form';
import { SkillsFormComponent } from './sections/skills-form/skills-form';
import { GenericFormComponent } from './sections/generic-form/generic-form';

@Component({
  selector: 'app-editor-forms',
  standalone: true,
  imports: [
    CommonModule, 
    PersonalInfoFormComponent,
    SummaryFormComponent,
    ExperienceFormComponent,
    EducationFormComponent,
    SkillsFormComponent,
    GenericFormComponent
  ],
  templateUrl: './editor-forms.html',
  styleUrl: './editor-forms.scss'
})
export class EditorForms {
  constructor(public editor: EditorStateService) {}

  getSelectedSectionData(): Section | undefined {
    const id = this.editor.selectedSection();
    if (!id) return undefined;
    return this.editor.sections().find(s => s.id === id);
  }

  updateSectionTitle(sectionId: string, title: string): void {
    this.editor.updateSectionTitle(sectionId, title);
  }
}
