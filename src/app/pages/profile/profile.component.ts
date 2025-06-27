import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToolbarComponent } from "../../components/toolbar/toolbar.component";
import { TitleComponent } from "../../components/title/title.component";
import { MatTableModule } from '@angular/material/table';
import { FormsModule } from '@angular/forms';
import { DataService } from '../../services/data.service';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { UserService } from '../../services/user.service';
import { IUser } from '../../interfaces/user-interface';

@Component({
  
  selector: 'app-profile',
  imports: [CommonModule, ToolbarComponent, TitleComponent, MatTableModule, FormsModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent {
  firstName: string = '';
  lastName: string = '';
  birthday: Date = new Date();
  bio: string = '';
  profileImageUrl: string = "assets/images/profile_picture.png";
  coffeeTypes = ['Espresso', 'Cappuccino', 'Latte Macchiato', 'Americano'];
  favoriteCoffee = '';
  profilePictureUrl?: string = undefined; // oder setze sie auf einen Bild-URL, wenn vorhanden
  error?: string;

  editBio(): void {
    console.log('Editing bio');
  }
  constructor(private userService: UserService, private auth: AuthService, private router: Router) {}

  // async ngOnInit() {
  //   const { data } = await this.auth.getUser();
  //   const userId = data.user?.id;
  //   console.log('User ID: ', userId);
  //   if (userId) {
  //     const user = await this.profileService.getProfileByUserId(userId);
  //     console.log('User: ', user);
  //     if (user) {
  //       this.firstName = user.first_name;
  //       this.lastName = user.last_name;
  //       this.birthdate = new Date(user.birthdate);
  //       this.bio = user.bio;
  //       this.favoriteCoffee = user.favorite_coffee;
  //       this.profilePictureUrl = user.profile_picture_url;
  //     }
  //   }
  // }

  async ngOnInit() {
  try {
    const { data } = await this.auth.getUser();
    const userId = data.user?.id;
    if (userId) {
      this.userService.getUserById(userId).subscribe({
        next: (user) => {
          if (user) {
            this.firstName = user.first_name;
            this.lastName = user.last_name;
            this.birthday = new Date(user.birthday);
            this.bio = user.profile_text;
            this.favoriteCoffee = user.fav_coffee;
            // this.profilePictureUrl = user.profile_picture_url;
          }
        },
        error: (err) => {
          this.error = 'Fehler beim Laden des Profils!';
        }
      });
    }
  } catch (err) {
    this.error = 'Fehler beim Laden des Benutzers!';
  }
}

  async logout() {
  await this.auth.signOut();
  this.router.navigate(['/login']);
}
}


