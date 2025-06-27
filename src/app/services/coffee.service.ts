import { Injectable } from '@angular/core';
import { supabase } from './supabase.client';
import { from, Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class CoffeeService {
  getCoffeeTypes(): Observable<string[]> {
    const promise = supabase
      .from('coffee_types')
      .select('name')
      .then(result => {
        if (result.error) throw result.error;
        return result.data.map((row: any) => row.name) as string[];
      });
    return from(promise);
  }
}