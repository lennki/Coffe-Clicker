import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToolbarComponent } from "../../components/toolbar/toolbar.component";
import { TitleComponent } from "../../components/title/title.component";
import { MatTableModule } from '@angular/material/table';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { UserService } from '../../services/user.service';
import { CoffeeService } from '../../services/coffee.service';
import { SupabaseClient } from '@supabase/supabase-js';
import { supabaseUrl } from '../../services/supabase.client';

@Component({
  
  selector: 'app-profile',
  imports: [CommonModule, ToolbarComponent, TitleComponent, MatTableModule, FormsModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss'
})
export class ProfileComponent {
  firstName: string = '';
  lastName: string = '';
  birthday: Date = new Date();
  bio: string = '';
  profileImageUrl: string = "assets/images/profile_picture.png";
  coffeeTypes: string[] = [];
  favoriteCoffee = '';
  profilePicture: string = '';
  error?: string;

  editBio(): void {
    console.log('Editing bio');
  }
  constructor(private userService: UserService, private auth: AuthService, private router: Router, private coffeeService: CoffeeService) {}

  async ngOnInit() {
    try {
      this.coffeeService.getCoffeeTypes().subscribe({
        next: (types) => {
          this.coffeeTypes = types;
        },
        error: () => {
          this.error = 'Fehler beim Laden der Kaffeesorten!';
        }
      });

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
              this.profilePicture = user.profile_picture;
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

  getAvatarUrl(imageName: string): string {
    return `${supabaseUrl}/storage/v1/object/public/avatars/${imageName}`;
  }
}