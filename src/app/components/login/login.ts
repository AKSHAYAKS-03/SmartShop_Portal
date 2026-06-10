import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {

  username = '';
  password = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  login() {
    this.authService
      .login(this.username, this.password)
      .subscribe({
        next: (data) => {
        console.log('login success', data);
        this.router.navigate(['/dashboard']);
      },

      error: (err) => {
        console.log('login error', err);
      }
      });
  }
}