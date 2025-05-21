import { Component } from '@angular/core';
import { ToolbarComponent } from "../../components/toolbar/toolbar.component";
import { MatTableModule } from '@angular/material/table';
import { TitleComponent } from '../../components/title/title.component';
import { TableComponent } from '../../components/table/table.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-stats',
  imports: [ToolbarComponent,TableComponent, MatTableModule, TitleComponent, CommonModule],
  templateUrl: './stats.component.html',
  styleUrl: './stats.component.scss'
})
export class StatsComponent {
 stats = [
    { name: 'Coffee drank', description: 'How many coffees did you drink today' },
    { name: 'Drinking streak', description: 'How many days in a row you drank coffee' },
    { name: 'Alice Johnson', description: 'Fan of cappuccino' },
  ];

  displayedColumns: string[] = ['name', 'description', 'edit'];

  editStats(stat: any): void {
    console.log('Editing friend:', stat);
  }
}
