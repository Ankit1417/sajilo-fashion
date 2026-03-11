import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class OrderService {
  constructor(private http: HttpClient) {}

  placeOrder(data: any) {
    return this.http.post('http://localhost:5000/api/orders/place', data);
  }

  getUserOrders(userId: any) {
    return this.http.get(`http://localhost:5000/api/orders/user/${userId}`);
  }

  getSellerOrders(sellerId: any) {
    return this.http.get(`http://localhost:5000/api/orders/seller/${sellerId}`);
  }

  updateOrderStatus(data: any) {
    return this.http.put(
      'http://localhost:5000/api/orders/update-status',
      data,
    );
  }
}
