import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {

  // Navigation items
  navItems = [
    { name: 'Men', link: '/men' },
    { name: 'Women', link: '/women' },
    { name: 'Traditional', link: '/traditional' },
    { name: 'New Arrivals', link: '/new-arrivals' }
  ];

  userRole: 'guest' | 'user' | 'seller' | 'admin' = 'guest';
  userName: string = '';

  showProfileMenu = false;

  constructor(
    private router: Router,
    private auth: AuthService
  ) {}

  ngOnInit(): void {

    // Subscribe to authentication state
    this.auth.currentRole$.subscribe(role => {

      if (role) {
        this.userRole = role as any;
        this.userName = localStorage.getItem('name') || '';
      } 
      else {
        this.userRole = 'guest';
        this.userName = '';
      }

    });

  }

  goToSellerPage() {
    console.log("Button clicked");
    
    if (this.userRole === 'guest') {
      this.router.navigate(['/login']);
    }
    else {
      this.router.navigate(['/become-seller']);
    }

  }

  toggleProfileMenu() {
    this.showProfileMenu = !this.showProfileMenu;
  }

  logout() {

    this.auth.logout();
    this.router.navigate(['/']);

  }

}