import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css'],
})
export class NavbarComponent implements OnInit {
  // Navigation items
  navItems = [
    { name: 'Men', link: '/men' },
    { name: 'Women', link: '/women' },
    { name: 'Traditional', link: '/traditional' },
    { name: 'New Arrivals', link: '/new-arrivals' },
  ];

  userRole: 'guest' | 'user' | 'seller' | 'admin' = 'guest';
  userName: string = '';

  showProfileMenu = false;

  // ⭐ SEARCH VARIABLES
  searchText: string = '';
  suggestions: any[] = [];

  constructor(
    private router: Router,
    private auth: AuthService,
    private productService: ProductService,
  ) {}

  ngOnInit(): void {
    // Subscribe to authentication state
    this.auth.currentRole$.subscribe((role) => {
      if (role) {
        this.userRole = role as any;
        this.userName = localStorage.getItem('name') || '';
      } else {
        this.userRole = 'guest';
        this.userName = '';
      }
    });
  }

  // ⭐ SEARCH FUNCTION
  onSearch() {
    if (this.searchText.trim().length < 2) {
      this.suggestions = [];
      return;
    }

    this.productService
      .searchProducts(this.searchText)
      .subscribe((res: any) => {
        this.suggestions = res;
      });
  }

  // searchText: string = '';

  searchProducts() {
    if (!this.searchText.trim()) {
      return;
    }

    this.router.navigate(['/search'], {
      queryParams: { q: this.searchText },
    });
  }

  // ⭐ CLICK SUGGESTION
  selectSuggestion(product: any) {
    this.searchText = product.name;
    this.suggestions = [];

    this.router.navigate(['/product', product._id]);
  }

  isSeller(): boolean {
    return this.userRole === 'seller';
  }

  isUser(): boolean {
    return this.userRole === 'user';
  }

  goToSellerPage() {
    if (this.userRole === 'guest') {
      this.router.navigate(['/login']);
    } else if (this.userRole === 'seller') {
      this.router.navigate(['/seller/dashboard']);
    } else if (this.userRole === 'user') {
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

  getSuggestions() {
    if (this.searchText.length < 2) {
      this.suggestions = [];
      return;
    }

    this.productService
      .searchProducts(this.searchText)
      .subscribe((res: any) => {
        this.suggestions = res;
      });
  }
}
