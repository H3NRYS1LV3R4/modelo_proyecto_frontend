import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { ListadoInstructor } from './pages/listado-instructor/listado-instructor';
import { Page404 } from './pages/page-404/page-404';
import { Login } from './auth/login/login';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
    {path: '', redirectTo: '/login', pathMatch: 'full'},
    {path: 'login', component: Login},
    {path: 'home', component: Home, canActivate: [authGuard]},
    {path: 'listado-instructor', component: ListadoInstructor, canActivate: [authGuard]},
    {path: 'instructor', loadComponent: () => import('./pages/instructor/instructor').then(m => m.Instructor), canActivate: [authGuard]},
    {path: 'instructor/:codigo', loadComponent: () => import('./pages/instructor/instructor').then(m => m.Instructor), canActivate: [authGuard]},
    {path: '**', component: Page404}
];
