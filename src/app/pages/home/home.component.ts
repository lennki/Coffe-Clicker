import { Component } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { SideNavigationComponent } from '../../components/side-navigation/side-navigation.component';
import { ToolbarComponent } from '../../components/toolbar/toolbar.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [MatToolbarModule, ToolbarComponent, CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {

   stats: { title: string; value: number; icon: string }[] = [
    {
      title: 'Total Users',
      value: 1000,
      icon: 'people'
    },
    {
      title: 'Active Users',
      value: 800,
      icon: 'check_circle'
    },
    {
      title: 'Inactive Users',
      value: 200,
      icon: 'cancel'
    },
    {
      title: 'New Users',
      value: 50,
      icon: 'person_add'
    }
  ]

  public brewCoffee() {
    console.log('Brewing coffee...');
  }
}