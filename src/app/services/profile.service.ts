import { Injectable } from '@angular/core';
import { IProfile } from '../interfaces/profile-interface';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DataService } from './data.service';

@Injectable({
  providedIn: 'root'
})
export class ProfileService {
  constructor(private http: HttpClient, private data: DataService) { }
  
    getProfiles(): Observable<IProfile[]> {
      return this.http.get<IProfile[]>(`${this.data.baseUrl}/profiles`);
    }
  
    postProfile(profile: IProfile): Observable<IProfile> {
      return this.http.post<IProfile>(`${this.data.baseUrl}/profiles`, profile);
    }
  
    getProfileById(id: number): Observable<IProfile> {
    return this.http.get<IProfile>(`${this.data.baseUrl}/profiles/${id}`);
    }
  
    patchProfile(profile: IProfile): Observable<IProfile> {
    return this.http.patch<IProfile>(`${this.data.baseUrl}/profiles/${profile.id}`, profile);
    }
}
