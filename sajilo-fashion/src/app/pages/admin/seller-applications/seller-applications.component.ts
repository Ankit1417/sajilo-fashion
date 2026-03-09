import { Component } from '@angular/core';
import { SellerService } from '../../../services/seller.service';

@Component({
  selector: 'app-seller-applications',
  templateUrl: './seller-applications.component.html'
})
export class SellerApplicationsComponent {

  applications: any[] = [];

  constructor(private sellerService: SellerService) {}

  ngOnInit() {
    this.applications = this.sellerService.getApplications();
  }

  approve(application: any) {
    application.status = 'approved';
  }

  reject(application: any) {
    application.status = 'rejected';
  }

}