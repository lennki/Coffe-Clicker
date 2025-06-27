import { Component, OnInit } from '@angular/core';
import { TitleComponent } from '../../components/title/title.component';
import { MatTableModule } from '@angular/material/table';
import { MatToolbarModule } from '@angular/material/toolbar';
import { ToolbarComponent } from "../../components/toolbar/toolbar.component";
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { IFriends } from '../../interfaces/friends-interface';
import { FriendsService } from '../../services/friends.service';

@Component({
  selector: 'app-friends',
  standalone: true,
  templateUrl: './friends.component.html',
  styleUrls: ['./friends.component.scss'],
  imports: [
    TitleComponent,
    MatTableModule,
    MatToolbarModule,
    ToolbarComponent,
    CommonModule,
    RouterModule
  ]
})
export class FriendsComponent implements OnInit {
  friends: IFriends[] = [];
  displayedColumns: string[] = ['name', 'description', 'edit', 'password'];
  loading = true;
  error?: string;

  constructor(private friendsService: FriendsService) {}

  ngOnInit(): void {
    this.friendsService.getFriends().subscribe({
      next: (data) => {
        this.friends = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Fehler beim Laden der Freunde!';
        this.loading = false;
      }
    });
  }

  editFriend(friend: IFriends): void {
    console.log('Editing friend:', friend);
  }
}