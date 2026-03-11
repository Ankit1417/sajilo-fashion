import { Component } from '@angular/core';
import { OrderService } from '../../services/order.service';

@Component({
  selector: 'app-seller-layout',
  templateUrl: './seller-layout.component.html',
})
export class SellerLayoutComponent {
  orderCount: number = 0;

  constructor(private orderService: OrderService) {}

  ngOnInit() {
    // first load
    this.loadOrders();

    // auto refresh every 5 seconds
    setInterval(() => {
      this.loadOrders();
    }, 5000);
  }

  loadOrders() {
    const sellerId = localStorage.getItem('userId');

    this.orderService.getSellerOrders(sellerId).subscribe((res: any) => {
      const activeOrders = res.filter(
        (order: any) => order.status !== 'Delivered',
      );

      this.orderCount = activeOrders.length;
    });
  }
}
