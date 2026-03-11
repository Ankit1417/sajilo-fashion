import { Component } from '@angular/core';
import { CartService } from '../../services/cart.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
})
export class CartComponent {
  cartItems: any[] = [];
  subtotal: number = 0;

  constructor(
    private cartService: CartService,
    private router: Router,
  ) {}

  ngOnInit() {
    const userId = localStorage.getItem('userId');

    this.cartService.getCart(userId!).subscribe((res: any) => {
      this.cartItems = res;
      this.calculateTotal();
    });
  }

  calculateTotal() {
    this.subtotal = 0;

    this.cartItems.forEach((item) => {
      this.subtotal += item.productId.price * item.quantity;
    });
  }

  updateQuantity(item: any, change: number) {
    const newQty = item.quantity + change;

    if (newQty < 1) return;

    this.cartService.updateCart(item._id, newQty).subscribe(() => {
      item.quantity = newQty;
      this.calculateTotal();
    });
  }

  removeItem(cartId: any) {
    this.cartService.removeCartItem(cartId).subscribe(() => {
      this.cartItems = this.cartItems.filter((i) => i._id !== cartId);

      this.calculateTotal();
    });
  }

  goToCheckout() {
    this.router.navigate(['/checkout']);
  }
}
