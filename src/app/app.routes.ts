import { Routes } from '@angular/router';
import { AuthGuard, redirectUnauthorizedTo, redirectLoggedInTo } from '@angular/fire/auth-guard';

import { HomeComponent } from './home/home';
import { CourseLayoutComponent } from './course-layout/course-layout';
import { LoginComponent } from './login/login';


const redirigirAlLogin = () => redirectUnauthorizedTo(['/']); 
const redirigirAlHome = () => redirectLoggedInTo(['/home']);

export const routes: Routes = [
  { 
    path: '', 
    component: LoginComponent, 
    canActivate: [AuthGuard], 
    data: { authGuardPipe: redirigirAlHome } 
  },
  

  { 
    path: 'home', 
    component: HomeComponent, 
    canActivate: [AuthGuard], 
    data: { authGuardPipe: redirigirAlLogin } 
  },
  
 
  { 
    path: 'curso/:id', 
    component: CourseLayoutComponent, 
    canActivate: [AuthGuard], 
    data: { authGuardPipe: redirigirAlLogin } 
  },

  { path: '**', redirectTo: '' }
];