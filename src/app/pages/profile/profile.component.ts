import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToolbarComponent } from "../../components/toolbar/toolbar.component";
import { TitleComponent } from "../../components/title/title.component";
import { MatTableModule } from '@angular/material/table';
import { FormsModule } from '@angular/forms';
import { DataService } from '../../services/data.service';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  
  selector: 'app-profile',
  imports: [CommonModule, ToolbarComponent, TitleComponent, MatTableModule, FormsModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent {
  firstName: string = '';
  lastName: string = 'Bella';
  email: string = 'test@mail.de';
  birthdate: Date = new Date(2005, 0, 5);
  bio: string = 'nachts ist kälter als draußen';
  profileImageUrl: string = "assets/images/profile_picture.png";
  coffeeTypes = ['Espresso', 'Cappuccino', 'Latte Macchiato', 'Americano'];
  favoriteCoffee = this.coffeeTypes[0];
  profilePictureUrl?: string = undefined; // oder setze sie auf einen Bild-URL, wenn vorhanden

  editBio(): void {
    console.log('Editing bio');
  }
  constructor(private dataService: DataService, private auth: AuthService, private router: Router) {}

  async ngOnInit() {
    const users = await this.dataService.getUsers();
    console.log(users);
    const user = await this.dataService.getUserById(1);
    if (user) {
      this.firstName = user.first_name;
    }
  }

  async logout() {
  await this.auth.signOut();
  this.router.navigate(['/login']);
}
}


