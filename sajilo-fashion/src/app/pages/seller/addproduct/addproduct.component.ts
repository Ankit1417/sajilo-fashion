import { Component } from '@angular/core';
import { SellerService } from '../../../services/seller.service';

@Component({
  selector: 'app-addproduct',
  templateUrl: './addproduct.component.html',
  styleUrls: ['./addproduct.component.css'],
})
export class AddproductComponent {
  product: any = {
    name: '',
    price: 0,
    category: '',
    style: '',
    sizes: [],
    stock: 0,
    images: [],
  };

  imagePreviews: string[] = [];

  constructor(private sellerService: SellerService) {}

  // 📸 Select Images
  onFileSelected(event: any) {
    const files = event.target.files;

    for (let i = 0; i < files.length; i++) {
      if (this.product.images.length >= 6) {
        alert('Maximum 6 images allowed');
        break;
      }

      const file = files[i];
      if (file.size > 2 * 1024 * 1024) {
        alert('Image must be less than 2MB');
        continue;
      }

      const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];

      if (!allowedTypes.includes(file.type)) {
        alert('Only JPG, PNG, WEBP allowed');
        continue;
      }

      this.product.images.push(file);

      const reader = new FileReader();

      reader.onload = (e: any) => {
        this.imagePreviews.push(e.target.result);
      };

      reader.readAsDataURL(file);
    }
  }

  // ❌ Remove Image
  removeImage(img: any) {
    const index = this.imagePreviews.indexOf(img);

    this.imagePreviews.splice(index, 1);
    this.product.images.splice(index, 1);
  }

  // 👕 Size Toggle
  toggleSize(event: any) {
    const size = event.target.value;

    if (event.target.checked) {
      this.product.sizes.push(size);
    } else {
      this.product.sizes = this.product.sizes.filter((s: any) => s !== size);
    }
  }

  // 🛍️ Add Product
  addProduct() {
    const formData = new FormData();

    const sellerId = localStorage.getItem('userId');

    if (!this.product.name || !this.product.price) {
      alert('Please fill required fields');
      return;
    }
    console.log(this.product);
    formData.append('sellerId', sellerId!);

    formData.append('name', this.product.name);
    formData.append('price', this.product.price);
    formData.append('category', this.product.category);
    formData.append('style', this.product.style);
    formData.append('stock', this.product.stock);
    formData.append('sizes', JSON.stringify(this.product.sizes));

    for (let img of this.product.images) {
      formData.append('images', img);
    }

    this.sellerService.addProduct(formData).subscribe((res) => {
      alert('Product added successfully!');

      this.product = {
        name: '',
        price: '',
        category: '',
        style: '',
        sizes: [],
        stock: '',
        images: [],
      };

      this.imagePreviews = [];
    });
  }
}
