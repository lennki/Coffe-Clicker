import { Injectable } from '@angular/core';
import { IFeed } from '../interfaces/feed-interface';
import { supabase } from './supabase.client';
import { from, Observable } from 'rxjs';
import { IDailyCoffee } from '../interfaces/daily-coffee-interface';

@Injectable({
  providedIn: 'root'
})
export class HomeService {
  constructor() {}

  getDailyCoffeeForUser(user_id: string): Observable<IDailyCoffee | null> {
    const promise = supabase
      .from('daily_coffee')
      .select('*')
      .eq('user_id', user_id)
      .single()
      .then(result => {
        if (result.error) throw result.error;
        return result.data as IDailyCoffee | null;
      });
    return from(promise);
  }

addCoffeeForUser(user_id: string, coffee_id?: string): Observable<any> {
  const promise = supabase
    .from('logs')
    .insert({ user_id, coffee_id })
    .select('*')
    .single()
    .then(result => {
      if (result.error) throw result.error;
      return result.data;
    });
  return from(promise);
}
}