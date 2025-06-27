import { Injectable } from '@angular/core';
import { IFriends } from '../interfaces/friends-interface';
import { supabase } from './supabase.client';
import { from, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FriendsService {
  constructor() {}

  // Nur alle Freunde laden
  getFriends(): Observable<IFriends[]> {
    const promise = supabase
      .from('profile_views')
      .select('*')
      .then(result => {
        if (result.error) throw result.error;
        return result.data as IFriends[];
      });
    return from(promise);
  }
}