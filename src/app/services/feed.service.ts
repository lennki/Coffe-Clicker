import { Injectable } from '@angular/core';
import { IFeed } from '../interfaces/feed-interface';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DataService } from './data.service';

@Injectable({
  providedIn: 'root'
})
export class FeedService {
  constructor(private http: HttpClient, private data: DataService) { }
  
    getFeeds(): Observable<IFeed[]> {
      return this.http.get<IFeed[]>(`${this.data.baseUrl}/feeds`);
    }
  
    postFeed(feed: IFeed): Observable<IFeed> {
      return this.http.post<IFeed>(`${this.data.baseUrl}/feeds`, feed);
    }
  
    getFeedById(id: number): Observable<IFeed> {
    return this.http.get<IFeed>(`${this.data.baseUrl}/feeds/${id}`);
  }
  
  patchFeed(feed: IFeed): Observable<IFeed> {
    return this.http.patch<IFeed>(`${this.data.baseUrl}/feeds/${feed.id}`, feed);
  }
}
