export interface Resume {
  id?: string;
  userId?: string;
  name: string;
  templateId: string;
  design: DesignSettings;
  sections: Section[];
  createdAt?: string;
  updatedAt?: string;
}

export interface Section {
  id: string;
  type: string;
  title: string;
  order: number;
  visible: boolean;
  data: Record<string, any>;
}

export interface DesignSettings {
  fontFamily: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  headingSize: number;
  subheadingSize: number;
  bodySize: number;
  sectionSpacing: number;
  lineHeight: number;
  margins: Margins;
  pageSize?: string;
}

export interface Margins {
  top: number;
  right: number;
  bottom: number;
  left: number;
}

export interface ResumeRequest {
  name: string;
  templateId: string;
  design?: DesignSettings;
  sections?: Section[];
}

export interface ReorderRequest {
  sectionIds: string[];
}

export const DEFAULT_DESIGN: DesignSettings = {
  fontFamily: 'Inter',
  primaryColor: '#2563eb',
  secondaryColor: '#1e293b',
  accentColor: '#8b5cf6',
  headingSize: 18,
  subheadingSize: 14,
  bodySize: 12,
  sectionSpacing: 16,
  lineHeight: 1.5,
  margins: { top: 40, right: 40, bottom: 40, left: 40 },
  pageSize: 'a4'
};

export type SectionType =
  | 'personal-info'
  | 'summary'
  | 'experience'
  | 'education'
  | 'skills'
  | 'projects'
  | 'certifications'
  | 'languages'
  | 'interests'
  | 'awards'
  | 'references'
  | 'volunteer'
  | 'custom';

export interface SectionDefinition {
  type: SectionType;
  title: string;
  icon: string;
  description: string;
  defaultData: Record<string, any>;
}

export const SECTION_DEFINITIONS: SectionDefinition[] = [
  {
    type: 'summary',
    title: 'Professional Summary',
    icon: 'description',
    description: 'A brief overview of your professional background',
    defaultData: { text: '' }
  },
  {
    type: 'experience',
    title: 'Work Experience',
    icon: 'work',
    description: 'Your professional work history',
    defaultData: { entries: [] }
  },
  {
    type: 'education',
    title: 'Education',
    icon: 'school',
    description: 'Your educational background',
    defaultData: { entries: [] }
  },
  {
    type: 'skills',
    title: 'Skills',
    icon: 'psychology',
    description: 'Technical and soft skills',
    defaultData: { entries: [] }
  },
  {
    type: 'projects',
    title: 'Projects',
    icon: 'folder_special',
    description: 'Notable projects you have worked on',
    defaultData: { entries: [] }
  },
  {
    type: 'certifications',
    title: 'Certifications',
    icon: 'verified',
    description: 'Professional certifications and licenses',
    defaultData: { entries: [] }
  },
  {
    type: 'languages',
    title: 'Languages',
    icon: 'translate',
    description: 'Languages you speak',
    defaultData: { entries: [] }
  },
  {
    type: 'interests',
    title: 'Interests',
    icon: 'interests',
    description: 'Hobbies and interests',
    defaultData: { entries: [] }
  },
  {
    type: 'awards',
    title: 'Awards & Honors',
    icon: 'emoji_events',
    description: 'Awards and recognition',
    defaultData: { entries: [] }
  },
  {
    type: 'references',
    title: 'References',
    icon: 'people',
    description: 'Professional references',
    defaultData: { entries: [] }
  },
  {
    type: 'volunteer',
    title: 'Volunteer Experience',
    icon: 'volunteer_activism',
    description: 'Volunteer work and community service',
    defaultData: { entries: [] }
  },
  {
    type: 'custom',
    title: 'Custom Section',
    icon: 'add_circle',
    description: 'Create a custom section with your own fields',
    defaultData: { entries: [] }
  }
];
