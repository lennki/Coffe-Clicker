import { Component, OnInit } from '@angular/core';
import { TitleComponent } from '../../components/title/title.component';
import { MatTableModule } from '@angular/material/table';
import { MatToolbarModule } from '@angular/material/toolbar';
import { ToolbarComponent } from "../../components/toolbar/toolbar.component";
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { IUser } from '../../interfaces/user-interface';
import { UserService } from '../../services/user.service';
import { supabaseUrl } from '../../services/supabase.client';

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
  friends: IUser[] = [];
  displayedColumns: string[] = ['profile_picture', 'name', 'description', 'more', 'password'];
  loading = true;
  error?: string;

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.userService.getUsers().subscribe({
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

  moreFriend(friend: IUser): void {
    console.log('more:', friend);
  }

  getAvatarUrl(imageName: string): string {
    return `${supabaseUrl}/storage/v1/object/public/avatars/${imageName}`;
  }
}