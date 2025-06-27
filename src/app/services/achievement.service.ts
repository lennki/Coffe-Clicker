import { Injectable } from '@angular/core';
import { Observable, from } from 'rxjs';
import { supabase } from './supabase.client';
import { IAchievement } from '../interfaces/achievement-interface';

@Injectable({
  providedIn: 'root'
})
export class AchievementService {
  constructor() {}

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