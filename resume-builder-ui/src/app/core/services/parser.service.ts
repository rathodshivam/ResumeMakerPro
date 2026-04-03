import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Section } from '../../models/resume.model';

@Injectable({ providedIn: 'root' })
export class ParserService {
  private readonly API_URL = 'http://localhost:8080/api/parser';

  constructor(private http: HttpClient) {}

  parseFile(file: File): Observable<Section[]> {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post<Section[]>(`${this.API_URL}/file`, formData);
  }

  parseLinkedIn(url: string): Observable<Section[]> {
    return this.http.post<Section[]>(`${this.API_URL}/linkedin`, { url });
  }

  parseNaukri(url: string): Observable<Section[]> {
    return this.http.post<Section[]>(`${this.API_URL}/naukri`, { url });
  }

  parsePortfolio(url: string): Observable<Section[]> {
    return this.http.post<Section[]>(`${this.API_URL}/portfolio`, { url });
  }
}
