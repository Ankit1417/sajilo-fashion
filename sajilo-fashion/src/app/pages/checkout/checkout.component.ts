import { Component } from '@angular/core';
import { OrderService } from '../../services/order.service';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
})
export class CheckoutComponent {
  address: any = {};

  paymentMethod = 'COD';

  constructor(
    private orderService: OrderService,
  ) {}

  placeOrder() {
    const userId = localStorage.getItem('userId');

    const data = {
      userId,
      address: this.address,
      paymentMethod: this.paymentMethod,
    };

    this.orderService.placeOrder(data).subscribe((res: any) => {
      alert('Order placed successfully!');
    });
  }
}
