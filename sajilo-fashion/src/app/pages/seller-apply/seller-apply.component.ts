import { Component } from '@angular/core';
import { SellerService } from '../../services/seller.service';

@Component({
  selector: 'app-seller-apply',
  templateUrl: './seller-apply.component.html'
})
export class SellerApplyComponent {

  step = 1;

  application: any = {
    shopName: '',
    ownerName: '',
    phone: '',
    address: '',
    identityNumber: '',
    description: ''
  };

  constructor(private sellerService: SellerService) {}

  nextStep() {
    this.step++;
  }

  prevStep() {
    this.step--;
  }

  submitApplication() {
    this.sellerService.submitApplication(this.application);
    alert("Application submitted successfully!");
  }

}