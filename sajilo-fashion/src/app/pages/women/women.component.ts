import { Component } from '@angular/core';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-women',
  templateUrl: './women.component.html',
})
export class WomenComponent {
  products: any[] = [];

  constructor(private productService: ProductService) {}

  ngOnInit() {
    this.productService.getWomenProducts().subscribe((res: any) => {
      this.products = res;
    });
  }
}
