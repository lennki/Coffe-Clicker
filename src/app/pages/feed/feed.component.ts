import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FeedService } from '../../services/feed.service';
import { IFeed } from '../../interfaces/feed-interface';

@Component({
  selector: 'app-feed',
  templateUrl: './feed.component.html',
  styleUrls: ['./feed.component.css'],
  standalone: true,
  imports: [CommonModule]
})
export class FeedComponent implements OnInit {
  feeds: (IFeed & { timeString: string })[] = [];
  loading = true;

  constructor(private feedService: FeedService) {}

  ngOnInit(): void {
    this.feedService.getFeeds().subscribe({
      next: (feeds) => {
        console.log('Feed-Daten:', feeds); // Debug-Ausgabe
        if (!feeds || feeds.length === 0) {
          console.warn('Keine Feeds gefunden oder Daten leer!');
        }
        this.feeds = (feeds ?? [])
          .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
          .map(feed => ({
            ...feed,
            timeString: new Date(feed.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          }));
        this.loading = false;
      },
      error: (err: any) => {
        console.error('Feed konnte nicht geladen werden:', err);
        this.loading = false;
      }
    });
  }
}