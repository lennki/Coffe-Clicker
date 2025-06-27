import { Injectable } from '@angular/core';
import { IUser } from '../interfaces/user-interface';
import { supabase } from './supabase.client';
import { from, Observable } from 'rxjs';
import { IBiography } from '../interfaces/biography-interface';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  constructor() {}

  getUsers(): Observable<IUser[]> {
    const promise = supabase
      .from('profile_views')
      .select('*')
      .then(result => {
        if (result.error) throw result.error;
        return result.data as IUser[];
      });
    return from(promise);
  }

  getUserById(user_id: string): Observable<IUser | null> {
    const promise = supabase
      .from('profile_views')
      .select('*')
      .eq('user_id', user_id)
      .single()
      .then(result => {
        if (result.error) throw result.error;
        return result.data as IUser | null;
      });
    return from(promise);
  }

  addUser(user: IUser): Observable<IUser> {
    const promise = supabase
      .from('users')
      .insert([user])
      .select()
      .single()
      .then(result => {
        if (result.error) throw result.error;
        return result.data as IUser;
      });
    return from(promise);
  }

  updateUser(user: IUser): Observable<IUser> {
    const biographyUpdate: any = {
      user_id: user.user_id,
      profile_text: user.profile_text,
      birthday: user.birthday,
      fav_coffee_id: user.fav_coffee_id
    };
    const promise = supabase
      .from('user_biographies')
      .update(biographyUpdate)
      .eq('user_id', user.user_id)
      .select()
      .single()
      .then(result => {
        if (result.error) throw result.error;
        return result.data as IUser;
      });
    return from(promise);
  }

  getUserBiograpy(user_id: string): Observable<IBiography | null> {
    const promise = supabase 
      .from('user_biographies')
      .select('*')
      .eq('user_id', user_id)
      .single()
      .then(result => {
        if (result.error) throw result.error;
        return result.data as IBiography | null;
      });
    return from(promise);
  }
}

