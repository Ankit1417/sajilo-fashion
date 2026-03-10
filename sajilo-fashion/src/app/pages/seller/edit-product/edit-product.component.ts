import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { SellerService } from '../../../services/seller.service';

@Component({
  selector: 'app-edit-product',
  templateUrl: './edit-product.component.html',
})
export class EditProductComponent {
  product: any = {
    name: '',
    price: '',
    category: '',
    style: '',
    stock: '',
    sizes: [],
    images: [],
  };

  selectedImages: any[] = [];

  constructor(
    private route: ActivatedRoute,
    private sellerService: SellerService,
    private router: Router,
  ) {}

  ngOnInit() {
    const productId = this.route.snapshot.paramMap.get('id');

    this.sellerService.getProductById(productId!).subscribe((data: any) => {
      this.product = data;
    });
  }

  onFileSelected(event: any) {
    const files = event.target.files;

    for (let i = 0; i < files.length; i++) {
      this.selectedImages.push(files[i]);
    }
  }

  updateProduct() {
    if (!this.product.name || !this.product.price) {
      alert('Product name and price are required');
      return;
    }

    const formData = new FormData();

    formData.append('name', this.product.name);
    formData.append('price', this.product.price);
    formData.append('category', this.product.category);
    formData.append('style', this.product.style);
    formData.append('stock', this.product.stock);
    formData.append('sizes', JSON.stringify(this.product.sizes));

    for (let img of this.selectedImages) {
      formData.append('images', img);
    }

    const productId = this.route.snapshot.paramMap.get('id');

    this.sellerService.updateProduct(productId!, formData).subscribe(() => {
      alert('Product updated successfully');

      this.router.navigate(['/seller/products']);
    });
  }
}
