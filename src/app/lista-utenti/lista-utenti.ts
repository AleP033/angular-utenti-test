import { Component, OnInit } from '@angular/core';
import { UserService } from '../services/utenti';
import { User } from '../models/user';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-lista-utenti',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './lista-utenti.html',
  styleUrls: ['./lista-utenti.css']
})
export class ListaUtentiComponent implements OnInit {

  users: User[] = [];

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.caricaUtenti();
  }

  caricaUtenti() {
    this.userService.getUsers().subscribe((data: User[]) => {
      this.users = data;
    });
  }
}
