import { Injectable } from '@angular/core';
import { IFriends } from '../interfaces/friends-interface';
import { supabase } from './supabase.client';
import { from, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FriendsService {
  constructor() {}

  // Alle Freunde laden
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

  // Freund nach ID laden
  getFriendById(user_id: number): Observable<IFriends | null> {
    const promise = supabase
      .from('profile_views')
      .select('*')
      .eq('user_id', user_id)
      .single()
      .then(result => {
        if (result.error) throw result.error;
        return result.data as IFriends | null;
      });
    return from(promise);
  }

  // Freund hinzufügen
  addFriend(friend: IFriends): Observable<IFriends> {
    const promise = supabase
      .from('profile_views')
      .insert([friend])
      .select()
      .single()
      .then(result => {
        if (result.error) throw result.error;
        return result.data as IFriends;
      });
    return from(promise);
  }

  // Freund aktualisieren
  updateFriend(friend: IFriends): Observable<IFriends> {
    const promise = supabase
      .from('profile_views')
      .update(friend)
      .eq('user_id', friend.user_id)
      .select()
      .single()
      .then(result => {
        if (result.error) throw result.error;
        return result.data as IFriends;
      });
    return from(promise);
  }
}