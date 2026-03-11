import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  API = 'http://localhost:5000/api/cart';

  constructor(private http: HttpClient) {}

  addToCart(data: any) {
    return this.http.post('http://localhost:5000/api/cart/add', data);
  }

  getCart(userId: any) {
    return this.http.get(`http://localhost:5000/api/cart/${userId}`);
  }

  updateCart(cartId: any, quantity: any) {
    return this.http.put('http://localhost:5000/api/cart/update', {
      cartId,
      quantity,
    });
  }

  removeCartItem(cartId: any) {
    return this.http.delete(`http://localhost:5000/api/cart/${cartId}`);
  }
}
