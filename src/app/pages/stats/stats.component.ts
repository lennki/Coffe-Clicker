import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToolbarComponent } from '../../components/toolbar/toolbar.component';
import { TitleComponent } from '../../components/title/title.component';
import { AuthService } from '../../services/auth.service';
import { UserService } from '../../services/user.service';
import { CoffeeService } from '../../services/coffee.service';
import { StatService } from '../../services/stat.service';
import { HomeService } from '../../services/home.service';
import { IUser } from '../../interfaces/user-interface';

@Component({
  selector: 'app-stats',
  standalone: true,
  imports: [CommonModule, ToolbarComponent, TitleComponent],
  templateUrl: './stats.component.html',
  styleUrl: './stats.component.scss'
})
export class StatsComponent implements OnInit {
  user?: IUser;
  favoriteCoffees: any[] = [];
  totalTodayCount = 0;
  totalAllTimeCount = 0;
  error?: string;

  constructor(
    private authService: AuthService,
    private userService: UserService,
    private coffeeService: CoffeeService,
    private homeService: HomeService
  ) {}

  async ngOnInit() {
    try {
      const { data } = await this.authService.getUser();
      const userId = data.user?.id;
      if (!userId) {
        this.error = 'Kein User gefunden!';
        return;
      }

      this.userService.getUserById(userId).subscribe({
        next: (user) => {
          if (user) {
            this.user = { ...user, user_id: user.user_id ?? 0, email: data.user?.email ?? '' };
          } else {
            this.error = 'Kein User-Datensatz gefunden!';
          }
        },
        error: () => this.error = 'Fehler beim Laden des Users!'
      });

      this.homeService.getAllTotalCoffeeCount(userId).subscribe({
        next: (totalCount) => {
          this.totalAllTimeCount = totalCount?.count ?? 0;
        },
        error: () => this.error = 'Fehler beim Laden der Gesamtstatistik!'
      });

      this.homeService.getDailyCoffeeForUser(userId).subscribe({
        next: (counts) => {
          this.totalTodayCount = counts?.coffee_count ?? 0;
        },
        error: () => this.error = 'Fehler beim Laden der Statistiken!'
      });

      this.homeService.getTotalCoffeeType(userId).subscribe({
        next: (coffeeTypes: any[]) => {
          this.favoriteCoffees = coffeeTypes;
        },
        error: () => this.error = 'Fehler beim Laden der Lieblingskaffees!'
      });

    } catch (err) {
      this.error = 'Fehler beim Initialisieren!';
    }
  }
}