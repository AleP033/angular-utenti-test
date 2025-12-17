import { Routes } from '@angular/router';
import { ListaUtentiComponent } from './lista-utenti/lista-utenti';

export const routes: Routes = [
  { path: 'utenti', component: ListaUtentiComponent },
  { path: '', redirectTo: 'utenti', pathMatch: 'full' }
];
