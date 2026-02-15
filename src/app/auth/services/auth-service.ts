import { inject, Injectable, signal } from '@angular/core';
import { User } from '../../interfaces/user';
import { Observable, tap } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { jwtDecode } from 'jwt-decode';

interface LoginResponse {
  token: string;
  user: User;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private URLBase: string = 'http://localhost:3000';
  private http = inject(HttpClient)
  private _user = signal<User | null>(null);
  user = this._user.asReadonly();

  constructor() {
    const token = localStorage.getItem('token')
    if (token) {
      this._user.set(jwtDecode<User>(token))
    }
  }

  login(email: string, password: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.URLBase}/login`, {email, password}).pipe(tap(response => {
      localStorage.setItem('token', response.token);
      this._user.set(response.user)
    }))
  }

  logout() {
    localStorage.removeItem('token')
    this._user.set(null);
  }

}
