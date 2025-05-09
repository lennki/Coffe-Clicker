import { provideRouter, Routes } from '@angular/router';

import { importProvidersFrom } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { HomeComponent } from './pages/home/home.component';

export const routes: Routes = [
    {
        path: '',
        component: HomeComponent,
        pathMatch: 'full'
    }
];

export const appProviders = [
    provideRouter(routes),
    importProvidersFrom(MatToolbarModule, MatButtonModule)
];