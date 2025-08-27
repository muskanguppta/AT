import { Routes } from '@angular/router';
import { Login } from './auth/login/login';
import { Register } from './auth/register/register';
import { MainDash } from './dashboard/main-dash/main-dash';
export const routes: Routes = [
    {
        path: '', component: Login
    },
    {
        path: 'register', component: Register
    },
    {
        path: 'dashboard', component: MainDash
    }
];
