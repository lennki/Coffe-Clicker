import { Injectable } from '@angular/core';
import { supabase } from './supabase.client';
import { from, Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class CoffeeService {

  getCoffeeTypes(): Observable<{id: number, name: string}[]> {
    const promise = supabase
      .from('coffee_types')
      .select('*')
      .then(result => {
        if (result.error) throw result.error;
        return result.data.map((row: any) => ({ id: row.id, name: row.name }));
      });
    return from(promise);
  }
}