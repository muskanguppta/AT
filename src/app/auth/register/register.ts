import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './register.html',
  styleUrls: ['./register.scss'],
})
export class Register {
  username = '';
  email = '';
  password = '';
  agree = false;

  constructor(private http: HttpClient) {}

  register() {
    if (!this.username || !this.email || !this.password || !this.agree) {
      alert('Please fill all fields and accept terms.');
      return;
    }

    const newUser = {
      username: this.username,
      email: this.email,
      password: this.password,
      role: 'user',
      firstName: '',
      lastName: ''
    };

    this.http.post('http://localhost:3000/users', newUser).subscribe({
      next: (user: any) => {
        // hardcoded token simulation
        const fakeJwt = 'fake-jwt-token-' + btoa(this.username + ':' + this.password);

        localStorage.setItem('user', JSON.stringify(user));
        localStorage.setItem('token', fakeJwt);

        alert('Registration successful! JWT stored.');
        this.username = '';
        this.email = '';
        this.password = '';
        this.agree = false;
      },
      error: () => {
        alert('Registration failed. Try again later.');
      }
    });
  }
}
