import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  constructor(private http: HttpClient) {}

  getProfile() {
    const token = localStorage.getItem('token');

    return this.http.get('http://localhost:5000/api/auth/profile', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  }

  updateProfile(data: any) {
    const token = localStorage.getItem('token');

    return this.http.put('http://localhost:5000/api/auth/profile', data, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  }
}
