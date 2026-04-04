import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

export interface AppConfig {
  features: {
    premiumTemplates: boolean;
    customWatermark: boolean;
    pdfExport: boolean;
  };
  colorPresets: { name: string; primary: string; secondary: string }[];
  fontOptions: string[];
  templates: { id: string; name: string; color: string }[];
  pageSizeOptions: { id: string; name: string; width: number; height: number }[];
}

const DEFAULT_CONFIG: AppConfig = {
  features: {
    premiumTemplates: false,
    customWatermark: true,
    pdfExport: true
  },
  colorPresets: [
    { name: 'Indigo', primary: '#4f46e5', secondary: '#1e1b4b' },
    { name: 'Blue', primary: '#2563eb', secondary: '#1e3a5f' },
    { name: 'Emerald', primary: '#059669', secondary: '#064e3b' },
    { name: 'Rose', primary: '#e11d48', secondary: '#4c0519' },
    { name: 'Purple', primary: '#7c3aed', secondary: '#2e1065' },
    { name: 'Amber', primary: '#d97706', secondary: '#451a03' },
    { name: 'Teal', primary: '#0d9488', secondary: '#134e4a' },
    { name: 'Slate', primary: '#475569', secondary: '#0f172a' },
  ],
  fontOptions: [
    'Inter', 'Roboto', 'Lato', 'Open Sans', 'Merriweather',
    'Playfair Display', 'Montserrat', 'Raleway', 'Source Sans Pro', 'Nunito'
  ],
  templates: [
    { id: 'classic', name: 'Classic', color: '#3b82f6' },
    { id: 'modern', name: 'Modern', color: '#8b5cf6' },
    { id: 'minimal', name: 'Minimal', color: '#6366f1' },
    { id: 'creative', name: 'Creative', color: '#ec4899' },
    { id: 'professional', name: 'Professional', color: '#0ea5e9' },
    { id: 'executive', name: 'Executive', color: '#f59e0b' }
  ],
  pageSizeOptions: [
    { id: 'a4', name: 'A4', width: 794, height: 1123 },
    { id: 'letter', name: 'US Letter', width: 816, height: 1056 }
  ]
};

@Injectable({
  providedIn: 'root'
})
export class ConfigService {
  private readonly API_URL = 'http://localhost:8080/api/config';
  
  // Expose as signal
  public config = signal<AppConfig>(DEFAULT_CONFIG);

  constructor(private http: HttpClient) {
    this.loadConfig();
  }

  loadConfig() {
    this.http.get<AppConfig>(this.API_URL).subscribe({
      next: (config) => {
        this.config.set(config);
      },
      error: (err) => {
        console.warn('Failed to load config from API, using defaults', err);
        this.config.set(DEFAULT_CONFIG);
      }
    });
  }
}
