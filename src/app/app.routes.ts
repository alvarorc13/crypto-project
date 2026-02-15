import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
    { path: '', redirectTo: 'home', pathMatch: 'full' },
    { path: 'home', component: Home},
    { path: 'missions', loadComponent: () => import('./pages/missions/missions').then(m => m.Missions), canActivate: [authGuard] },
    { path: 'add-mission', loadComponent: () => import('./pages/new-mission/new-mission').then(m => m.NewMission), canActivate: [authGuard] },
    { path: 'login', loadComponent: () => import('./pages/login/login').then(m => m.Login) }
];