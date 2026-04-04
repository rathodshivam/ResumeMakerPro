import { Injectable, signal, computed, inject } from '@angular/core';
import { Resume, Section, DesignSettings, DEFAULT_DESIGN } from '../../models/resume.model';
import { ResumeService } from './resume.service';

export type SaveStatus = 'saved' | 'saving' | 'unsaved' | 'error';

@Injectable({ providedIn: 'root' })
export class EditorStateService {
  private resumeService = inject(ResumeService);

  private resume = signal<Resume | null>(null);
  private activeSidebarTab = signal<string>('sections');
  private activeSection = signal<string | null>(null);
  private zoom = signal<number>(80);

  // Undo / Redo history
  public history = signal<Resume[]>([]);
  public historyIndex = signal<number>(-1);
  private debounceTimer: any = null;

  // UI State
  public sidebarCollapsed = signal<boolean>(false);
  public formsPanelCollapsed = signal<boolean>(true);

  // Save State
  public saveStatus = signal<SaveStatus>('saved');
  public lastSavedTime = signal<Date | null>(null);

  readonly currentResume = computed(() => this.resume());
  readonly sidebarTab = computed(() => this.activeSidebarTab());
  readonly selectedSection = computed(() => this.activeSection());
  readonly zoomLevel = computed(() => this.zoom());

  readonly sections = computed(() => {
    const r = this.resume();
    return r ? [...r.sections].sort((a, b) => a.order - b.order) : [];
  });

  readonly visibleSections = computed(() => {
    return this.sections().filter(s => s.visible);
  });

  readonly design = computed(() => {
    return this.resume()?.design || DEFAULT_DESIGN;
  });

  readonly canUndo = computed(() => this.historyIndex() > 0);
  readonly canRedo = computed(() => this.historyIndex() < this.history().length - 1);

  private backendSaveTimer: any = null;

  private scheduleBackendSave() {
    clearTimeout(this.backendSaveTimer);
    if (this.saveStatus() !== 'saving') {
      this.saveStatus.set('unsaved');
    }
    this.backendSaveTimer = setTimeout(() => {
      this.saveResume();
    }, 2000);
  }

  private scheduleHistoryPush() {
    clearTimeout(this.debounceTimer);
    
    // Mark as unsaved immediately and schedule DB push decouple from history stack
    this.scheduleBackendSave();

    this.debounceTimer = setTimeout(() => {
      const current = this.resume();
      if (!current) return;
      const clone = JSON.parse(JSON.stringify(current));
      let newHistory = this.history().slice(0, this.historyIndex() + 1);
      
      if (newHistory.length > 0 && JSON.stringify(newHistory[newHistory.length - 1]) === JSON.stringify(clone)) return;
      
      newHistory.push(clone);
      if (newHistory.length > 30) newHistory.shift();
      
      this.history.set(newHistory);
      this.historyIndex.set(newHistory.length - 1);
    }, 2000); // 2000ms debounce
  }

  saveResume(): void {
    const r = this.resume();
    if (!r || !r.id) return;
    
    this.saveStatus.set('saving');
    
    this.resumeService.updateResume(r.id, r).subscribe({
      next: (savedResume) => {
        this.saveStatus.set('saved');
        this.lastSavedTime.set(new Date());
      },
      error: (err) => {
        console.error('Failed to auto-save resume', err);
        this.saveStatus.set('error');
      }
    });
  }

  undo(): void {
    if (this.canUndo()) {
      const newIndex = this.historyIndex() - 1;
      this.historyIndex.set(newIndex);
      this.resume.set(JSON.parse(JSON.stringify(this.history()[newIndex])));
      this.scheduleBackendSave();
    }
  }

  redo(): void {
    if (this.canRedo()) {
      const newIndex = this.historyIndex() + 1;
      this.historyIndex.set(newIndex);
      this.resume.set(JSON.parse(JSON.stringify(this.history()[newIndex])));
      this.scheduleBackendSave();
    }
  }

  setResume(resume: Resume): void {
    const clone = JSON.parse(JSON.stringify(resume));
    this.resume.set(clone);
    this.history.set([clone]);
    this.historyIndex.set(0);
  }

  setSidebarTab(tab: string): void {
    this.activeSidebarTab.set(tab);
  }

  selectSection(sectionId: string | null): void {
    this.activeSection.set(sectionId);
    if (sectionId) {
      this.activeSidebarTab.set('sections');
    }
  }

  setZoom(zoom: number): void {
    this.zoom.set(Math.max(50, Math.min(150, zoom)));
  }

  updateSection(sectionId: string, data: Record<string, any>): void {
    const r = this.resume();
    if (!r) return;
    const updated = {
      ...r,
      sections: r.sections.map(s =>
        s.id === sectionId ? { ...s, data: { ...s.data, ...data } } : s
      )
    };
    this.resume.set(updated);
    this.scheduleHistoryPush();
  }

  updateSectionTitle(sectionId: string, title: string): void {
    const r = this.resume();
    if (!r) return;
    const updated = {
      ...r,
      sections: r.sections.map(s =>
        s.id === sectionId ? { ...s, title } : s
      )
    };
    this.resume.set(updated);
    this.scheduleHistoryPush();
  }

  toggleSectionVisibility(sectionId: string): void {
    const r = this.resume();
    if (!r) return;
    const updated = {
      ...r,
      sections: r.sections.map(s =>
        s.id === sectionId ? { ...s, visible: !s.visible } : s
      )
    };
    this.resume.set(updated);
    this.scheduleHistoryPush();
  }

  addSection(section: Section): void {
    const r = this.resume();
    if (!r) return;
    const maxOrder = r.sections.reduce((max, s) => Math.max(max, s.order), -1);
    section.order = maxOrder + 1;
    const updated = { ...r, sections: [...r.sections, section] };
    this.resume.set(updated);
    this.scheduleHistoryPush();
  }

  removeSection(sectionId: string): void {
    const r = this.resume();
    if (!r) return;
    const updated = {
      ...r,
      sections: r.sections.filter(s => s.id !== sectionId)
    };
    this.resume.set(updated);
    this.scheduleHistoryPush();
    if (this.activeSection() === sectionId) {
      this.activeSection.set(null);
    }
  }

  reorderSections(sectionIds: string[]): void {
    const r = this.resume();
    if (!r) return;
    const sectionMap = new Map(r.sections.map(s => [s.id, s]));
    const reordered = sectionIds.map((id, index) => {
      const s = sectionMap.get(id)!;
      return { ...s, order: index };
    });
    this.resume.set({ ...r, sections: reordered });
    this.scheduleHistoryPush();
  }

  updateDesign(design: Partial<DesignSettings>): void {
    const r = this.resume();
    if (!r) return;
    this.resume.set({
      ...r,
      design: { ...r.design, ...design } as DesignSettings
    });
    this.scheduleHistoryPush();
  }

  updateResumeName(name: string): void {
    const r = this.resume();
    if (!r) return;
    this.resume.set({ ...r, name });
    this.scheduleHistoryPush();
  }

  setTemplate(templateId: string): void {
    const r = this.resume();
    if (!r) return;
    this.resume.set({ ...r, templateId });
    this.scheduleHistoryPush();
  }
}
