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
  coffeeTypes: { id: number, name: string }[] = [];
  favoriteCoffeeId: number | null = null;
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
          this.coffeeTypes = types.map((name: string, idx: number) => ({ id: idx + 1, name }));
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
              const found = this.coffeeTypes.find(c => c.name === user.fav_coffee);
              this.favoriteCoffeeId = found ? found.id : (this.coffeeTypes[0]?.id ?? 1);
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

  async updateProfile() {
    try {
      const { data } = await this.auth.getUser();
      const userId = data.user?.id;
      
      if (userId) {
        this.userService.getUserById(userId).subscribe({
          next: (currentUser) => {
            if (currentUser) {
              const updatedUser = {
                ...currentUser,
                first_name: this.firstName,
                last_name: this.lastName,
                birthday: this.birthday,
                profile_text: this.bio,
                fav_coffee_id: this.favoriteCoffeeId ?? 1 
              };

              this.userService.updateUser(updatedUser).subscribe({
                next: (response) => {
                  console.log('Profile updated successfully!');
                },
                error: (err) => {
                  this.error = 'Fehler beim Aktualisieren des Profils!';
                  console.error('Error updating profile:', err);
                }
              });
            }
          },
          error: (err) => {
            this.error = 'Fehler beim Laden der aktuellen Profildaten!';
            console.error('Error loading current profile:', err);
          }
        });
      }
    } catch (err) {
      this.error = 'Fehler beim Aktualisieren des Profils!';
      console.error('Error updating profile:', err);
    }
  }

  getAvatarUrl(imageName: string): string {
    return `${supabaseUrl}/storage/v1/object/public/avatars/${imageName}`;
  }
}