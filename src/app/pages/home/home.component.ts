import { Component } from '@angular/core';
import { HomeService } from '../../services/home.service';
import { AuthService } from '../../services/auth.service';
import { IDailyCoffee } from '../../interfaces/daily-coffee-interface';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  imports: [
  ]
})
export class HomeComponent {
  infoText: string = 'Welcome to your personal coffee tracker! Click the button below to add a coffee to your daily count.';
  coffeeCount: IDailyCoffee | null | undefined;
  coffeeImage: string = 'assets/images/coffee_cup.png';
  loading: boolean = true;
  error?: string;
  userId?: string;

  constructor(private homeService: HomeService, private auth: AuthService, private userService: UserService) {}

  async ngOnInit() {
    const { data } = await this.auth.getUser();
    const user_id = data.user?.id;
    if (typeof user_id === 'string') {
      this.userId = user_id;
      this.homeService.getDailyCoffeeForUser(user_id).subscribe({
        next: (data) => {
          this.coffeeCount = data;
          this.loading = false;
        },
        error: (err) => {
          this.error = 'Fehler beim Laden der Freunde!';
          this.loading = false;
        }
      });
    } else {
      this.error = 'Benutzer-ID nicht gefunden!';
      this.loading = false;
    }
  }

  async addCoffee(): Promise<void> {
  if (!this.userId) {
    this.error = 'Benutzer-ID nicht gefunden!';
    return;
  }

  this.loading = true;

  this.userService.getUserBiograpy(this.userId).subscribe({
    next: (biography) => {
      const coffee_id = biography?.fav_coffee_id; 
      if (!coffee_id) {
        this.error = 'Kein Lieblingskaffee gefunden!';
        this.loading = false;
        return;
      }

      this.homeService.addCoffeeForUser(this.userId!, coffee_id.toString()).subscribe({
        next: (logEntry) => {
          this.homeService.getDailyCoffeeForUser(this.userId!).subscribe({
            next: (data) => {
              this.coffeeCount = data;  
              this.loading = false;
            },
            error: (err) => {
              this.error = 'Fehler beim Aktualisieren!';
              this.loading = false;
            }
          });
        },
        error: (err) => {
          this.error = 'Fehler beim Hinzufügen des Kaffees!';
          this.loading = false;
        }
      });
    },
    error: (err) => {
      this.error = 'Fehler beim Laden der Biography!';
      this.loading = false;
    }
  });
}
}