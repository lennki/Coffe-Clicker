import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SideNavigationComponent } from "./components/side-navigation/side-navigation.component";
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  imports: [RouterModule, SideNavigationComponent, HttpClientModule],
  styleUrls: ['./app.component.scss'],
  standalone: true
})
export class AppComponent {
  title = 'coffee-clicker-angular';
}