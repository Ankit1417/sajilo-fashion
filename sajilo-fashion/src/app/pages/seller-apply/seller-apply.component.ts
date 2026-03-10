import { Component } from '@angular/core';
import { SellerService } from '../../services/seller.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-seller-apply',
  templateUrl: './seller-apply.component.html',
})
export class SellerApplyComponent {
  step = 1;

  application: any = {
    shopName: '',
    ownerName: '',
    phone: '',
    address: '',
    identityNumber: '',
    description: '',
  };

  constructor(
    private sellerService: SellerService,
    private router: Router,
  ) {}

  nextStep() {
    this.step++;
  }

  prevStep() {
    this.step--;
  }

  submitApplication() {
    const userId = localStorage.getItem('userId');

    if (!userId) {
      alert('User not logged in');
      this.router.navigate(['/login']);
      return;
    }

    this.application.userId = userId;

    this.sellerService.submitApplication(this.application).subscribe({
      next: (res: any) => {
        alert('Application submitted successfully!');

        this.router.navigate(['/']);
      },

      error: (err: any) => {
        if (err.error?.message) {
          alert(err.error.message);
        } else {
          alert('Something went wrong');
        }
      },
    });
  }
}
