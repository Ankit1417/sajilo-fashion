import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class SellerService {
  API = 'http://localhost:5000/api/seller';

  constructor(private http: HttpClient) {}

  submitApplication(data: any) {
    return this.http.post(`${this.API}/apply`, data);
  }

  getApplications() {
    return this.http.get(`${this.API}/applications`);
  }

  approve(id: string) {
    return this.http.put(`${this.API}/approve/${id}`, {});
  }

  reject(id: string) {
    return this.http.put(`${this.API}/reject/${id}`, {});
  }

  deleteApplication(id: string) {
    return this.http.delete(`${this.API}/delete/${id}`);
  }

  addProduct(data: any) {
    return this.http.post('http://localhost:5000/api/products/add', data);
  }

  getMyProducts(id: string) {
    return this.http.get(`http://localhost:5000/api/products/seller/${id}`);
  }

  deleteProduct(id: string) {
    return this.http.delete(`http://localhost:5000/api/products/delete/${id}`);
  }

  updateProduct(id: string, data: any) {
    return this.http.put(
      `http://localhost:5000/api/products/update/${id}`,
      data,
    );
  }

  getProductById(id: string) {
    return this.http.get(`${this.API}/product/${id}`);
  }

  // getSellerStats(id: string) {
  //   return this.http.get(
  //     `http://localhost:5000/api/products/seller-stats/${id}`,
  //   );
  // }

   getSellerStats(sellerId: string) {
    return this.http.get(
      `http://localhost:5000/api/seller/stats/${sellerId}`
    );
  }
}
