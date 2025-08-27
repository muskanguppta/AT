import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './login.html',
  styleUrls: ['./login.scss'],
})
export class Login {
  username = '';
  password = '';
  agree = false;

  constructor(private http: HttpClient) {}

  login() {
    if (!this.username || !this.password) {
      alert('Please enter both username and password');
      return;
    }

    this.http
      .get<any[]>(`http://localhost:3000/users?username=${this.username}&password=${this.password}`)
      .subscribe({
        next: (users) => {
          if (users.length > 0) {
            const user = users[0];
            if (this.agree) {
              localStorage.setItem('user', JSON.stringify(user));
            }
            alert(`Welcome ${user.firstName} ${user.lastName} (${user.role})`);
          } else {
            alert('Invalid username or password');
          }
        },
        error: () => {
          alert('Server unavailable, try again later.');
        },
      });
  }
}
