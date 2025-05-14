import { Component } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { SideNavigationComponent } from '../../components/side-navigation/side-navigation.component';
import { ToolbarComponent } from '../../components/toolbar/toolbar.component';

@Component({
  selector: 'app-home',
  imports: [MatToolbarModule, SideNavigationComponent,ToolbarComponent ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {

}