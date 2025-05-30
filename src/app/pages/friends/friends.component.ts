import { Component, OnInit } from '@angular/core';
import { TitleComponent } from '../../components/title/title.component';
import { MatTableModule } from '@angular/material/table';
import { MatToolbarModule } from '@angular/material/toolbar';
import { ToolbarComponent } from "../../components/toolbar/toolbar.component";
import { CommonModule } from '@angular/common';
import { DataService, IUser } from '../../services/data.service';
import { HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router';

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
  users: IUser[] = [];
  displayedColumns: string[] = ['name', 'description', 'edit'];

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.dataService.getUsers().subscribe(users => {
      this.users = users;
    });
  }

  editFriend(friend: any): void {
    console.log('Editing friend:', friend);
  }
}