import { Component, signal } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ResumeService } from '../../core/services/resume.service';
import { ParserService } from '../../core/services/parser.service';
import { Section } from '../../models/resume.model';

interface TemplateOption {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
}

interface SourceOption {
  id: string;
  name: string;
  description: string;
  icon: string;
  needsUrl: boolean;
  needsFile: boolean;
  placeholder?: string;
}

@Component({
  selector: 'app-create-resume',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './create-resume.component.html',
  styleUrl: './create-resume.component.scss'
})
export class CreateResumeComponent {
  currentStep = signal(1);
  resumeName = '';
  selectedTemplate = signal<string>('modern');
  selectedSource = signal<string>('');
  sourceUrl = '';
  sourceFile: File | null = null;

  // Parsing modal
  showParsing = signal(false);
  parsingSteps = [
    { label: 'Connecting to source...', done: false },
    { label: 'Extracting profile data...', done: false },
    { label: 'Parsing experience & education...', done: false },
    { label: 'Organizing sections...', done: false },
    { label: 'Preparing your resume...', done: false }
  ];
  currentParsingStep = signal(0);
  parsedSections: Section[] = [];
  parsingComplete = signal(false);

  templates: TemplateOption[] = [
    { id: 'classic', name: 'Classic', description: 'Traditional & timeless', icon: 'style', color: '#3b82f6' },
    { id: 'modern', name: 'Modern', description: 'Bold & contemporary', icon: 'auto_awesome', color: '#8b5cf6' },
    { id: 'minimal', name: 'Minimal', description: 'Clean & elegant', icon: 'crop_square', color: '#6366f1' },
    { id: 'creative', name: 'Creative', description: 'Vibrant & expressive', icon: 'palette', color: '#ec4899' },
    { id: 'professional', name: 'Professional', description: 'Polished & formal', icon: 'business_center', color: '#0ea5e9' },
    { id: 'executive', name: 'Executive', description: 'Premium & refined', icon: 'diamond', color: '#f59e0b' }
  ];

  sources: SourceOption[] = [
    { id: 'scratch', name: 'Build from Scratch', description: 'Start with a pre-filled template and customize', icon: 'edit_note', needsUrl: false, needsFile: false },
    { id: 'linkedin', name: 'LinkedIn', description: 'Import your LinkedIn profile data', icon: 'link', needsUrl: true, needsFile: false, placeholder: 'https://linkedin.com/in/yourprofile' },
    { id: 'naukri', name: 'Naukri', description: 'Import from your Naukri profile', icon: 'work', needsUrl: true, needsFile: false, placeholder: 'https://naukri.com/mnjuser/profile' },
    { id: 'file', name: 'Resume File', description: 'Upload an existing PDF or DOCX resume', icon: 'upload_file', needsUrl: false, needsFile: true },
    { id: 'portfolio', name: 'Portfolio Website', description: 'Extract data from your portfolio site', icon: 'language', needsUrl: true, needsFile: false, placeholder: 'https://yourportfolio.com' },
    { id: 'other', name: 'Other Platform', description: 'Import from any professional platform', icon: 'apps', needsUrl: true, needsFile: false, placeholder: 'https://platform.com/yourprofile' }
  ];

  constructor(
    private resumeService: ResumeService,
    private parserService: ParserService,
    private router: Router
  ) {}

  nextStep(): void {
    if (this.currentStep() === 1 && !this.resumeName.trim()) return;
    if (this.currentStep() < 3) {
      this.currentStep.update(s => s + 1);
    }
  }

  prevStep(): void {
    if (this.currentStep() > 1) {
      this.currentStep.update(s => s - 1);
    }
  }

  selectTemplate(id: string): void {
    this.selectedTemplate.set(id);
  }

  selectSource(id: string): void {
    this.selectedSource.set(id);
  }

  getSelectedSource(): SourceOption | undefined {
    return this.sources.find(s => s.id === this.selectedSource());
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.sourceFile = input.files[0];
    }
  }

  startCreation(): void {
    const source = this.selectedSource();
    if (!source) return;

    this.showParsing.set(true);
    this.currentParsingStep.set(0);
    this.parsingComplete.set(false);
    this.parsingSteps.forEach(s => s.done = false);

    // Simulate parsing steps
    this.runParsingAnimation().then(() => {
      // Call appropriate parser
      if (source === 'scratch') {
        this.createResume([]);
      } else if (source === 'file' && this.sourceFile) {
        this.parserService.parseFile(this.sourceFile).subscribe({
          next: (sections) => this.createResume(sections),
          error: () => this.createResume([])
        });
      } else if (source === 'linkedin') {
        this.parserService.parseLinkedIn(this.sourceUrl).subscribe({
          next: (sections) => this.createResume(sections),
          error: () => this.createResume([])
        });
      } else if (source === 'naukri') {
        this.parserService.parseNaukri(this.sourceUrl).subscribe({
          next: (sections) => this.createResume(sections),
          error: () => this.createResume([])
        });
      } else if (source === 'portfolio' || source === 'other') {
        this.parserService.parsePortfolio(this.sourceUrl).subscribe({
          next: (sections) => this.createResume(sections),
          error: () => this.createResume([])
        });
      } else {
        this.createResume([]);
      }
    });
  }

  private async runParsingAnimation(): Promise<void> {
    for (let i = 0; i < this.parsingSteps.length; i++) {
      this.currentParsingStep.set(i);
      await this.delay(800 + Math.random() * 600);
      this.parsingSteps[i].done = true;
    }
  }

  private createResume(sections: Section[]): void {
    this.resumeService.createResume({
      name: this.resumeName.trim(),
      templateId: this.selectedTemplate(),
      sections: sections.length > 0 ? sections : undefined
    }).subscribe({
      next: (resume) => {
        this.parsingComplete.set(true);
        setTimeout(() => {
          this.router.navigate(['/editor', resume.id]);
        }, 1000);
      },
      error: () => {
        this.showParsing.set(false);
      }
    });
  }

  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}
