import { Injectable, signal, computed } from '@angular/core';
import { Resume, Section, DesignSettings, DEFAULT_DESIGN } from '../../models/resume.model';

@Injectable({ providedIn: 'root' })
export class EditorStateService {
  private resume = signal<Resume | null>(null);
  private activeSidebarTab = signal<string>('sections');
  private activeSection = signal<string | null>(null);
  private zoom = signal<number>(80);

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

  setResume(resume: Resume): void {
    this.resume.set({ ...resume });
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
  }

  addSection(section: Section): void {
    const r = this.resume();
    if (!r) return;
    const maxOrder = r.sections.reduce((max, s) => Math.max(max, s.order), -1);
    section.order = maxOrder + 1;
    const updated = { ...r, sections: [...r.sections, section] };
    this.resume.set(updated);
  }

  removeSection(sectionId: string): void {
    const r = this.resume();
    if (!r) return;
    const updated = {
      ...r,
      sections: r.sections.filter(s => s.id !== sectionId)
    };
    this.resume.set(updated);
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
  }

  updateDesign(design: Partial<DesignSettings>): void {
    const r = this.resume();
    if (!r) return;
    this.resume.set({
      ...r,
      design: { ...r.design, ...design } as DesignSettings
    });
  }

  updateResumeName(name: string): void {
    const r = this.resume();
    if (!r) return;
    this.resume.set({ ...r, name });
  }

  setTemplate(templateId: string): void {
    const r = this.resume();
    if (!r) return;
    this.resume.set({ ...r, templateId });
  }
}
