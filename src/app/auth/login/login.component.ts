import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
  standalone: true,
  imports: [FormsModule, CommonModule]
})
export class LoginComponent {
  loginData = { username: '', password: '' };
  errorMessage: string = '';
  showPassword: boolean = false;

  constructor(private router: Router) {}

  onLogin() {
    if (this.loginData.username === 'admin' && this.loginData.password === 'admin123') {
      alert('Login successful');
      this.router.navigate(['/admin-dashboard']);
    } else {
      this.errorMessage = 'Invalid credentials';
    }
  }

  onInputChange() {
    this.errorMessage = '';
  }

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }
}
