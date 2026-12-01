import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard-guard';

export const routes: Routes = [
    
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    loadComponent: () => import('./features/login/login').then((m) => m.Login),
  },
  {
    path: 'inicio',
    canActivate: [authGuard],
    loadComponent: () => import('./features/inicio/inicio').then((m) => m.Inicio),
  },
  {
    path: 'categorias',
    canActivate: [authGuard],
    loadComponent: () => import('./features/categorias/categorias').then((m) => m.Categorias),
  },
  {
    path: 'proveedores',
    canActivate: [authGuard],
    loadComponent: () => import('./features/proveedores/proveedores').then((m) => m.Proveedores),
  },
  {
  path: 'historial',
  canActivate: [authGuard],
  loadComponent: () => import('./features/historial/historial').then((m) => m.Historial),
  },
  {
  path: 'empleados',
  canActivate: [authGuard],
  loadComponent: () => import('./features/alta-empleados/alta-empleados').then((m) => m.AltaEmpleados),
  },
  {
    path: '**', // Cualquier ruta inventada redirige al login
    redirectTo: 'login',
  },

];
