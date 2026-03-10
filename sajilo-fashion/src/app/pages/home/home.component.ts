import { Component } from '@angular/core';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html'
})
export class HomeComponent {

  products:any[]=[];

  constructor(private productService:ProductService){}

  ngOnInit(){

    this.productService.getAllProducts()
    .subscribe((res:any)=>{

      this.products = res;

    });

  }

}