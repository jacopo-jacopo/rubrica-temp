import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterOutlet, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { SessionService } from './servizi/session.service';
import { UserService } from './servizi/user.service';
import { User } from './modelli/user.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {

  username = '';
  password = '';
  errore = '';
  loggedUser: User | null = null;

  constructor(private session: SessionService, private router: Router, private userService: UserService) {}

  ngOnInit(): void {
    this.loggedUser=this.session.getLoggedUser();
  }

  login() {
    this.errore = '';
    this.userService.getUserByUsername(this.username).subscribe({
      next: (users: User[]) => {
        let user:User=users[0];
        if (user && user.password === this.password) {
          this.session.setLoggedUser(user);
          this.loggedUser=this.session.getLoggedUser();
          this.router.navigate(['/rubrica']);
        } else {
          this.errore = 'Password errata';
        }
      },
      error: () => {
        this.errore = 'Utente non trovato';
      }
    });
  }

  logout() {
    this.session.clearLoggedUser();
    this.loggedUser=this.session.getLoggedUser();
    this.router.navigate(['/home']);
  }
}

