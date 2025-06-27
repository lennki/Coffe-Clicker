import { Injectable } from '@angular/core';
import { supabase } from './supabase.client';

@Injectable({
  providedIn: 'root'
})
export class ProfileService {
  constructor() {}

  // Lade das Profil eines Users anhand der User-ID
  async getProfileByUserId(userId: string) {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('user_id', userId)
      .single();
    if (error) throw error;
    return data;
  }

  // Aktualisiere das Profil eines Users
  async updateProfile(userId: string, updates: any) {
    const { data, error } = await supabase
      .from('users')
      .update(updates)
      .eq('user_id', userId)
      .single();
    if (error) throw error;
    return data;
  }
}