import { Component } from '@angular/core';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-traditional',
  templateUrl: './traditional.component.html',
})
export class TraditionalComponent {
  products: any[] = [];

  constructor(private productService: ProductService) {}

  ngOnInit() {
    this.productService.getTraditionalProducts().subscribe((res: any) => {
      this.products = res;
    });
  }
}
