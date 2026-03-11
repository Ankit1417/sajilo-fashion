import { Component, OnInit } from '@angular/core';
import { OrderService } from '../../../services/order.service';

@Component({
  selector: 'app-seller-orders',
  templateUrl: './seller-orders.component.html',
})
export class SellerOrdersComponent implements OnInit {
  orders: any[] = [];
  filteredOrders: any[] = [];
  selectedFilter = 'All';

  constructor(private orderService: OrderService) {}

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders() {
    const sellerId = localStorage.getItem('userId');

    this.orderService.getSellerOrders(sellerId).subscribe((res: any) => {
      this.orders = res;
      this.applyFilter(this.selectedFilter);
    });
  }

  applyFilter(status: string) {
    this.selectedFilter = status;

    if (status === 'All') {
      this.filteredOrders = this.orders;
    } else {
      this.filteredOrders = this.orders.filter(
        (order) => order.status === status,
      );
    }
  }

  updateStatus(orderId: any, status: string) {
    this.orderService.updateOrderStatus({ orderId, status }).subscribe(() => {
      const order = this.orders.find((o) => o._id === orderId);

      if (order) {
        order.status = status;
      }

      this.applyFilter(this.selectedFilter);
    });
  }
}
