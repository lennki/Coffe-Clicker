import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FeedService } from '../../services/feed.service';
import { IFeed } from '../../interfaces/feed-interface';

@Component({
  selector: 'app-feed',
  templateUrl: './feed.component.html',
  //styleUrls: ['./feed.component.css'],
  standalone: true,
  imports: [CommonModule]
})
export class FeedComponent implements OnInit {
  feeds: (IFeed & { timeString: string })[] = [];

  constructor(private feedService: FeedService) {}

  ngOnInit(): void {
    // this.feedService.getFeeds().subscribe((feeds) => {
    //   this.feeds = feeds
    //     .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
    //     .map(feed => ({
    //       ...feed,
    //       timeString: new Date(feed.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    //     }));
    // });
    const dummyFeeds: IFeed[] = [
    {
      id: 1,
      user: 'Anna',
      type: 'coffee',
      timestamp: new Date().toISOString()
    },
    {
      id: 2,
      user: 'Ben',
      type: 'achievement',
      timestamp: new Date(Date.now() - 600000).toISOString(),
      achievement: 'Erster Kaffee'
    },
    {
      id: 3,
      user: 'Chris',
      type: 'coffee',
      timestamp: new Date(Date.now() - 1200000).toISOString()
    }
  ];
  this.feeds = dummyFeeds
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
    .map(feed => ({
      ...feed,
      timeString: new Date(feed.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }));
  }
}