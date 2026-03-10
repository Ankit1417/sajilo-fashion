import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
})
export class LoginComponent {
  user: any = {
    email: '',
    password: '',
  };

  constructor(
    private auth: AuthService,
    private router: Router,
  ) {}

  login() {
    this.auth.login(this.user).subscribe((res: any) => {
      localStorage.setItem('token', res.token);
      localStorage.setItem('role', res.role);
      localStorage.setItem('name', res.name);
      localStorage.setItem('userId', res.userId);

      this.auth.setLogin(res.role);

      if (res.role === 'admin') {
        this.router.navigate(['/control-center']);
      } else {
        this.router.navigate(['/']); // user and seller both go to home
      }
    });
  }
}
