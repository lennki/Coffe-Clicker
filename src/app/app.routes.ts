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
import { AuthGuard } from './services/auth.guard';


export const routes: Routes = [
  { path: 'home', component: HomeComponent, canActivate: [AuthGuard] },
  { path: 'stats', component: StatsComponent, canActivate: [AuthGuard] },
  { path: 'achievements', component: AchievementsComponent, canActivate: [AuthGuard] },
  { path: 'settings', component: SettingsComponent, canActivate: [AuthGuard] },
  { path: 'feed', component: FeedComponent, canActivate: [AuthGuard]  },
  { path: 'profile', component: ProfileComponent, canActivate: [AuthGuard] },
  { path: 'friends', component: FriendsComponent, canActivate: [AuthGuard] },
  { path: 'friends/new', component: FriendsDetailComponent, canActivate: [AuthGuard] },      // <--- Add this
  { path: 'friends/:id', component: FriendsDetailComponent, canActivate: [AuthGuard] },      // <--- And this
  { path: 'login', component: LoginComponent },
  { path: '**', redirectTo: '/home' },
  { path: '', redirectTo: '/home', pathMatch: 'full' },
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