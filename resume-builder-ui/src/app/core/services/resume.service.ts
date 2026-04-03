import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Resume, ResumeRequest, DesignSettings, Section, ReorderRequest } from '../../models/resume.model';

@Injectable({ providedIn: 'root' })
export class ResumeService {
  private readonly API_URL = 'http://localhost:8080/api/resumes';

  constructor(private http: HttpClient) {}

  getResumes(): Observable<Resume[]> {
    return this.http.get<Resume[]>(this.API_URL);
  }

  getResume(id: string): Observable<Resume> {
    return this.http.get<Resume>(`${this.API_URL}/${id}`);
  }

  createResume(request: ResumeRequest): Observable<Resume> {
    return this.http.post<Resume>(this.API_URL, request);
  }

  updateResume(id: string, request: ResumeRequest): Observable<Resume> {
    return this.http.put<Resume>(`${this.API_URL}/${id}`, request);
  }

  updateSections(id: string, sections: Section[]): Observable<Resume> {
    return this.http.patch<Resume>(`${this.API_URL}/${id}/sections`, sections);
  }

  updateDesign(id: string, design: DesignSettings): Observable<Resume> {
    return this.http.patch<Resume>(`${this.API_URL}/${id}/design`, design);
  }

  reorderSections(id: string, request: ReorderRequest): Observable<Resume> {
    return this.http.patch<Resume>(`${this.API_URL}/${id}/reorder`, request);
  }

  duplicateResume(id: string): Observable<Resume> {
    return this.http.post<Resume>(`${this.API_URL}/${id}/duplicate`, {});
  }

  deleteResume(id: string): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/${id}`);
  }
}
