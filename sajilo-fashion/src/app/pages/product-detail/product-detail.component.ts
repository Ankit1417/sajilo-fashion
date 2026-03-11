import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { CartService } from 'src/app/services/cart.service';

@Component({
  selector: 'app-product-detail',
  templateUrl: './product-detail.component.html',
})
export class ProductDetailComponent {
  product: any;

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private cartService: CartService,
    private router: Router,
  ) {}

  selectedImage: string = '';
  selectedSize: string = '';

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');

    this.productService.getProduct(id!).subscribe((res: any) => {
      this.product = res;

      // set first image as default
      if (this.product.images && this.product.images.length) {
        this.selectedImage = this.product.images[0];
      }
    });
  }

  selectSize(size: string) {
    this.selectedSize = size;
  }

  changeImage(img: string) {
    this.selectedImage = img;
  }

  buyNow() {
    if (!this.selectedSize) {
      alert('Please select a size');
      return;
    }

    const token = localStorage.getItem('token');

    if (!token) {
      this.router.navigate(['/login']);
      return;
    }

    alert('Proceeding to checkout');
  }

  addToCart() {
    if (!this.selectedSize) {
      alert('Please select size');
      return;
    }

    const token = localStorage.getItem('token');

    if (!token) {
      this.router.navigate(['/login']);
      return;
    }

    const userId = localStorage.getItem('userId');

    const data = {
      userId: userId,
      productId: this.product._id,
      size: this.selectedSize,
      quantity: 1,
    };

    this.cartService.addToCart(data).subscribe(() => {
      alert('Added to cart');
    });
  }
}
