// src/app/services/api.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface IUser {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
}

@Injectable({
  providedIn: 'root'
})
export class DataService {

   baseUrl = 'http://192.168.0.209:8000';
  constructor(private http: HttpClient) {}

  getUsers(): Observable<IUser[]> {
    return this.http.get<IUser[]>(`${this.baseUrl}/users`);
  }

  postUser(user: IUser): Observable<IUser> {
    return this.http.post<IUser>(`${this.baseUrl}/users`, user);
  }

  getUserById(id: number): Observable<IUser> {
  return this.http.get<IUser>(`${this.baseUrl}/users/${id}`);
}

patchUser(user: IUser): Observable<IUser> {
  return this.http.patch<IUser>(`${this.baseUrl}/users/${user.id}`, user);
}
}
