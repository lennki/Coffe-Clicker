import { Component } from '@angular/core';
import { TitleComponent } from '../../components/title/title.component';
import { TableComponent } from '../../components/table/table.component';
import { MatTableModule } from '@angular/material/table';
import { MatToolbarModule } from '@angular/material/toolbar';
import { ToolbarComponent } from "../../components/toolbar/toolbar.component";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-friends',
  templateUrl: './friends.component.html',
  styleUrls: ['./friends.component.scss'],
  imports: [TitleComponent, TableComponent, MatTableModule, MatToolbarModule, ToolbarComponent, CommonModule]
})
export class FriendsComponent {
  friends = [
    { name: 'John Doe', description: 'Loves coffee' },
    { name: 'Jane Smith', description: 'Enjoys espresso' },
    { name: 'Alice Johnson', description: 'Fan of cappuccino' },
  ];

  displayedColumns: string[] = ['name', 'description', 'edit'];

  editFriend(friend: any): void {
    console.log('Editing friend:', friend);
  }
}