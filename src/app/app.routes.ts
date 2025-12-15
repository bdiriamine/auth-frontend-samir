import { Routes } from '@angular/router';

export const routes: Routes = [
    // {path: '',loadComponent:()=> import('./pages/home/home').then(c => c.Home)},
    // {path: 'login',loadComponent:()=> import('./pages/login/login').then(c => c.Login)},
    // {path: 'register',loadComponent:()=> import('./pages/register/register').then(c => c.Register)},
  { 
    path: '', 
    loadComponent: () => import('./modules/home/home').then(m => m.Home)
  },
  { 
    path: 'auth', 
    loadChildren: () => import('./modules/auth/auth.routes').then(m => m.AuthRoutingModule)
  }
    
];
