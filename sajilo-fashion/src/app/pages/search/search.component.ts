import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-search',
  templateUrl: './search.component.html'
})
export class SearchComponent implements OnInit {

  products:any[] = [];
  query:string='';

  constructor(
    private route:ActivatedRoute,
    private productService:ProductService
  ){}

  ngOnInit(){

    this.route.queryParams.subscribe(params=>{
      this.query = params['q'];
      this.searchProducts();
    });

  }

  searchProducts(){

    this.productService.searchProducts(this.query)
      .subscribe((res:any)=>{
        this.products = res;
      });

  }

}