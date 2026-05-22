import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { TollLog, CreateTollLogDto, ApiResponse } from '../models/toll-log.model';

@Injectable({
  providedIn: 'root',
})
export class TollLogService {
  private apiUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  getLogs(): Observable<TollLog[]> {
    return this.http
      .get<ApiResponse<TollLog[]>>(`${this.apiUrl}/logs`)
      .pipe(map((res) => res.data));
  }

  createLog(dto: CreateTollLogDto): Observable<TollLog> {
    return this.http
      .post<ApiResponse<TollLog>>(`${this.apiUrl}/logs`, dto)
      .pipe(map((res) => res.data));
  }

  updateLog(id: string, changes: Partial<Pick<TollLog, 'status' | 'flagged'>>): Observable<TollLog> {
    return this.http
      .put<ApiResponse<TollLog>>(`${this.apiUrl}/logs/${id}`, changes)
      .pipe(map((res) => res.data));
  }

  deleteLog(id: string): Observable<void> {
    return this.http
      .delete<ApiResponse<null>>(`${this.apiUrl}/logs/${id}`)
      .pipe(map(() => undefined));
  }
}
