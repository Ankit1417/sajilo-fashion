import { Component, OnInit } from '@angular/core';
import { SellerService } from '../../../services/seller.service';

@Component({
  selector: 'app-products-list',
  templateUrl: './products-list.component.html'
})
export class ProductsListComponent implements OnInit {

  products: any[] = [];

  constructor(private sellerService: SellerService) {}

  ngOnInit(): void {

    const sellerId = localStorage.getItem("userId");

    this.sellerService.getMyProducts(sellerId!)
    .subscribe((res: any) => {

      this.products = res;

    });

  }

  deleteProduct(id: string) {

    if(!confirm("Are you sure you want to delete this product?")){
      return;
    }

    this.sellerService.deleteProduct(id)
    .subscribe(() => {

      this.products =
      this.products.filter(p => p._id !== id);

    });

  }

}