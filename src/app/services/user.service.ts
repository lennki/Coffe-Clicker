import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { DataService,  } from './data.service';
import { HttpClient } from '@angular/common/http';
import { IUser } from '../interfaces/user-interface';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor(private http: HttpClient, private data: DataService) { }
  
    getUsers(): Observable<IUser[]> {
      return this.http.get<IUser[]>(`${this.data.baseUrl}/users`);
    }
  
    postUser(user: IUser): Observable<IUser> {
      return this.http.post<IUser>(`${this.data.baseUrl}/users`, user);
    }
  
    getUserById(id: number): Observable<IUser> {
    return this.http.get<IUser>(`${this.data.baseUrl}/users/${id}`);
  }
  
  patchUser(user: IUser): Observable<IUser> {
    return this.http.patch<IUser>(`${this.data.baseUrl}/users/${user.id}`, user);
  }

}