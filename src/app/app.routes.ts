import { Routes } from '@angular/router';
import { HomeComponent } from './home/home';
import { CourseLayoutComponent } from './course-layout/course-layout';
import { LoginComponent } from './login/login';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: '', component: HomeComponent },
  { path: 'curso/cuantica', component: CourseLayoutComponent },
  { path: '**', redirectTo: '' }
];