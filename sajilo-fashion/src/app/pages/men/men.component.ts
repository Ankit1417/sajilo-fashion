import { Component } from '@angular/core';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-men',
  templateUrl: './men.component.html',
})
export class MenComponent {
  products: any[] = [];

  constructor(private productService: ProductService) {}

  ngOnInit() {
    this.productService.getMenProducts().subscribe((res: any) => {
      // console.log(res);
      this.products = res;
    });
  }
}
