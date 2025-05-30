import { Injectable } from '@angular/core';
import { IAchievement } from '../interfaces/achievement-interface';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DataService } from './data.service';

@Injectable({
  providedIn: 'root'
})
export class AchievementService {

  constructor(private http: HttpClient, private data: DataService) { }
  
    getAchievements(): Observable<IAchievement[]> {
      return this.http.get<IAchievement[]>(`${this.data.baseUrl}/achievements`);
    }
  
    postAchievement(achievement: IAchievement): Observable<IAchievement> {
      return this.http.post<IAchievement>(`${this.data.baseUrl}/achievements`, achievement);
    }
  
    getAchievementById(id: number): Observable<IAchievement> {
    return this.http.get<IAchievement>(`${this.data.baseUrl}/achievements/${id}`);
  }
  
  patchAchievement(achievement: IAchievement): Observable<IAchievement> {
    return this.http.patch<IAchievement>(`${this.data.baseUrl}/achievements/${achievement.id}`, achievement);
  }
}
