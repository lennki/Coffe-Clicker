import { Routes } from '@angular/router';
import { MainPageComponent } from './components/main-page/main.component';

export const routes: Routes = [
    {
        path: '',
        component: MainPageComponent,
        pathMatch: 'full'
    }
];