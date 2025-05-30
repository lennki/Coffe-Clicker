import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { DataService } from './data.service';
import { IStat } from '../interfaces/stat-interface';

@Injectable({
  providedIn: 'root'
})
export class StatService {
  constructor(private http: HttpClient, private data: DataService) { }
  
    getStats(): Observable<IStat[]> {
      return this.http.get<IStat[]>(`${this.data.baseUrl}/stats`);
    }
  
    postStat(stat: IStat): Observable<IStat> {
      return this.http.post<IStat>(`${this.data.baseUrl}/stats`, stat);
    }
  
    getStatById(id: number): Observable<IStat> {
    return this.http.get<IStat>(`${this.data.baseUrl}/stats/${id}`);
  }
  
  patchStat(stat: IStat): Observable<IStat> {
    return this.http.patch<IStat>(`${this.data.baseUrl}/stats/${stat.id}`, stat);
  }
}
