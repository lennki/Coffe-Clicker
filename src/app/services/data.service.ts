// src/app/services/api.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IUser } from '../interfaces/user-interface';
import { supabase } from './supabase.client';



@Injectable({
  providedIn: 'root'
})
export class DataService {
  public baseUrl: string = 'https://supa-coffee.pr.holz-edv.de/';
  constructor() {}

  async getUsers() {
    const { data, error } = await supabase.from('users').select('*');
    if (error) throw error;
    return data;
  }

  async getUserById(id: number) {
    const { data, error } = await supabase.from('users').select('*').eq('user_id', id).single();
    if (error) throw error;
    return data;
  }

  async insertUser(user: any) {
    const { data, error } = await supabase.from('users').insert([user]);
    if (error) throw error;
    return data;
  }

  async updateUser(user: any) {
    const { data, error } = await supabase.from('users').update(user).eq('id', user.id);
    if (error) throw error;
    return data;
  }
}
