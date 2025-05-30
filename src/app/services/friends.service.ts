import { Injectable } from '@angular/core';
import { IFriends } from '../interfaces/friends-interface';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DataService } from './data.service';

@Injectable({
  providedIn: 'root'
})
export class FriendsService {
  constructor(private http: HttpClient, private data: DataService) { }
  
    getFriendss(): Observable<IFriends[]> {
      return this.http.get<IFriends[]>(`${this.data.baseUrl}/friendss`);
    }
  
    postFriends(friends: IFriends): Observable<IFriends> {
      return this.http.post<IFriends>(`${this.data.baseUrl}/friendss`, friends);
    }
  
    getFriendsById(id: number): Observable<IFriends> {
    return this.http.get<IFriends>(`${this.data.baseUrl}/friendss/${id}`);
  }
  
  patchFriends(friends: IFriends): Observable<IFriends> {
    return this.http.patch<IFriends>(`${this.data.baseUrl}/friendss/${friends.id}`, friends);
  }
}
