import { Component } from '@angular/core';
import { ListaUtentiComponent } from './lista-utenti/lista-utenti';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ListaUtentiComponent, CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {}
