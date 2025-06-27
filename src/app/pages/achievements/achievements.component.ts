import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AchievementService } from '../../services/achievement.service';
import { IAchievement } from '../../interfaces/achievement-interface';
import { supabase } from '../../services/supabase.client';

@Component({
  selector: 'app-achievements',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './achievements.component.html',
  styleUrls: ['./achievements.component.scss']
})
export class AchievementsComponent implements OnInit {
  achievements: IAchievement[] = [];
  allAchievements: IAchievement[] = [];
  myAchievementIds = new Set<number>();
  loading = true;
  error?: string;
  showAll = false;

  constructor(private achievementService: AchievementService) {}

  async ngOnInit() {
    const { data: { user }, error } = await supabase.auth.getUser();
    if (error || !user) {
      this.error = 'Nicht eingeloggt oder Benutzer konnte nicht geladen werden!';
      this.loading = false;
      return;
    }

    this.achievementService.getAllAchievements().subscribe({
      next: (allAchievements) => {
        this.allAchievements = allAchievements;
        this.achievementService.getMyAchievements(user.id).subscribe({
          next: (myAchievements) => {
            this.achievements = myAchievements;
            this.myAchievementIds = new Set(myAchievements.map(a => a.achievement_id));
            this.loading = false;
          },
          error: () => {
            this.error = 'Fehler beim Laden deiner Achievements!';
            this.loading = false;
          }
        });
      },
      error: () => {
        this.error = 'Fehler beim Laden aller Achievements!';
        this.loading = false;
      }
    });
  }

  hasAchievement(achievement: IAchievement): boolean {
    return this.myAchievementIds.has(achievement.achievement_id);
  }

  toggleShowAll() {
    this.showAll = !this.showAll;
  }
}