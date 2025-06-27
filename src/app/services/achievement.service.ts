import { Injectable } from '@angular/core';
import { Observable, from } from 'rxjs';
import { supabase } from './supabase.client';
import { IAchievement } from '../interfaces/achievement-interface';

@Injectable({
  providedIn: 'root'
})
export class AchievementService {
  constructor() {}

  // Alle Achievements laden
  getAllAchievements(): Observable<IAchievement[]> {
    const promise = supabase
      .from('achievements')
      .select('*')
      .then(result => {
        if (result.error) throw result.error;
        return result.data as IAchievement[];
      });
    return from(promise);
  }

  // Nur die Achievements des aktuellen Nutzers laden
  getMyAchievements(userId: string): Observable<IAchievement[]> {
    const promise = supabase
      .from('my_achievements')
      .select('*')
      .eq('user_id', userId)
      .then(result => {
        if (result.error) throw result.error;
        return result.data as IAchievement[];
      });
    return from(promise);
  }
}