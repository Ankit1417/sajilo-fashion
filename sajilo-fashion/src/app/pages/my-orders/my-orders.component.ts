import { Component, OnInit } from '@angular/core';
import { OrderService } from 'src/app/services/order.service';

@Component({
  selector: 'app-my-orders',
  templateUrl: './my-orders.component.html',
  styleUrls: ['./my-orders.component.css'],
})
export class MyOrdersComponent implements OnInit {

  orders: any[] = [];

  constructor(private orderService: OrderService) {}

  ngOnInit(): void {

    this.loadOrders();

    // Auto refresh every 5 seconds to update order status
    setInterval(() => {
      this.loadOrders();
    }, 5000);

  }

  loadOrders() {

    const userId = localStorage.getItem('userId');

    if (!userId) return;

    this.orderService.getUserOrders(userId)
      .subscribe((res: any) => {
        this.orders = res;
      });

  }

}