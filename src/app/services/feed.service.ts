import { Injectable } from '@angular/core';
import { IFeed } from '../interfaces/feed-interface';
import { supabase } from './supabase.client';
import { from, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FeedService {
  constructor() {}

  getFeeds(): Observable<IFeed[]> {
    const promise = supabase
      .from('feed')
      .select('*')
      .then(result => {
        if (result.error) throw result.error;
        return result.data as IFeed[];
      });
    return from(promise);
  }
}