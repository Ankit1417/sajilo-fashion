import { Component, OnInit } from '@angular/core';
import { SellerService } from '../../../services/seller.service';

@Component({
  selector: 'app-seller-dashboard',
  templateUrl: './sellerdashboard.component.html',
})
export class SellerdashboardComponent implements OnInit {
  stats = {
    totalProducts: 0,
    totalStock: 0,
    lowStock: 0,
    totalOrders: 0,
    pendingOrders: 0,
    shippedOrders: 0,
    deliveredOrders: 0,
    totalEarnings: 0,
  };

  constructor(private sellerService: SellerService) {}

  ngOnInit(): void {
    const sellerId = localStorage.getItem('userId');

    if (!sellerId) return;

    this.loadSellerStats(sellerId);
  }

  loadSellerStats(sellerId: string) {
    this.sellerService.getSellerStats(sellerId).subscribe((res: any) => {
      this.stats = {
        totalProducts: res.totalProducts || 0,
        totalStock: res.totalStock || 0,
        lowStock: res.lowStock || 0,
        totalOrders: res.totalOrders || 0,
        pendingOrders: res.pendingOrders || 0,
        shippedOrders: res.shippedOrders || 0,
        deliveredOrders: res.deliveredOrders || 0,
        totalEarnings: res.totalEarnings || 0,
      };
    });
  }
}
