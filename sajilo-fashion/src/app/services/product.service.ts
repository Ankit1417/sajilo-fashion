import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  getProducts(): Product[] {

    return [
      {
        id: "1",
        name: "Men's Premium Hoodie",
        brand: "Urban Style",
        price: 2500,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab",
        category: "men",
        sellerId: "seller1",
        stock: 10
      },
      {
        id: "2",
        name: "Women's Summer Dress",
        brand: "Fashion Hub",
        price: 3200,
        image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d",
        category: "women",
        sellerId: "seller1",
        stock: 5
      }
    ];

  }

}