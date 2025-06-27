import { importProvidersFrom, NgModule } from '@angular/core';
import { provideRouter, RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { StatsComponent } from './pages/stats/stats.component';
import { AchievementsComponent } from './pages/achievements/achievements.component';
import { SettingsComponent } from './pages/settings/settings.component';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { FriendsComponent } from './pages/friends/friends.component';
import { FriendsDetailComponent } from './pages/friends/friends-detail/friends-detail.component';
import { FeedComponent } from './pages/feed/feed.component';
import { ProfileComponent } from './pages/profile/profile.component';
import { LoginComponent } from './pages/login/login.component';


export const routes: Routes = [
  { path: 'home', component: HomeComponent },
  { path: 'stats', component: StatsComponent },
  { path: 'achievements', component: AchievementsComponent },
  { path: 'settings', component: SettingsComponent },
  { path: 'feed', component: FeedComponent  },
  { path: 'profile', component: ProfileComponent },
  { path: 'friends', component: FriendsComponent },
  { path: 'friends/new', component: FriendsDetailComponent },      // <--- Add this
  { path: 'friends/:id', component: FriendsDetailComponent },      // <--- And this
  { path: 'login', component: LoginComponent },
  { path: '**', redirectTo: '/login' },
  { path: '', redirectTo: '/login', pathMatch: 'full' },
];
// ...existing code...

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}

export const appProviders = [
    provideRouter(routes),
    importProvidersFrom(MatToolbarModule, MatButtonModule)
];