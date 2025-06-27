// import { Injectable } from '@angular/core';
// import { IFriend } from '../interfaces/interface';
// import { HttpClient } from '@angular/common/http';
// import { Observable } from 'rxjs';
// import { DataService } from './data.service';

// @Injectable({
//   providedIn: 'root'
// })
// export class FriendService {
//   constructor(private http: HttpClient, private data: DataService) { }
  
//     getFriends(): Observable<IFriend[]> {
//       return this.http.get<IFriend[]>(`${this.data.baseUrl}/friends`);
//     }
  
//     postFriend(friend: IFriend): Observable<IFriend> {
//       return this.http.post<IFriend>(`${this.data.baseUrl}/friends`, friend);
//     }
  
//     getFriendById(id: number): Observable<IFriend> {
//     return this.http.get<IFriend>(`${this.data.baseUrl}/friends/${id}`);
//   }
  
//   patchFriend(friend: IFriend): Observable<IFriend> {
//     return this.http.patch<IFriend>(`${this.data.baseUrl}/friends/${friend.id}`, friend);
//   }
// }
