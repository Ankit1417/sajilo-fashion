import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  API = 'http://localhost:5000/api/products';

  constructor(private http: HttpClient) {}

  getAllProducts() {
    return this.http.get(`${this.API}/all`);
  }

  getProduct(id: string) {
    return this.http.get(`http://localhost:5000/api/products/${id}`);
  }

  getMenProducts() {
    return this.http.get('http://localhost:5000/api/products/men');
  }

  getWomenProducts() {
    return this.http.get('http://localhost:5000/api/products/women');
  }

  getTraditionalProducts() {
    return this.http.get('http://localhost:5000/api/products/traditional');
  }

  getNewArrivals() {
    return this.http.get('http://localhost:5000/api/products/new-arrivals');
  }

  searchProducts(query: string) {
    return this.http.get(`http://localhost:5000/api/products/search/${query}`);
  }
}
