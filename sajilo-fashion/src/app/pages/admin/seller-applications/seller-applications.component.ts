import { Component } from '@angular/core';
import { SellerService } from '../../../services/seller.service';

@Component({
  selector: 'app-seller-applications',
  templateUrl: './seller-applications.component.html',
})
export class SellerApplicationsComponent {
  applications: any[] = [];

  constructor(private sellerService: SellerService) {}

  ngOnInit() {
    this.sellerService.getApplications().subscribe((res: any) => {
      this.applications = res;
    });
  }

  approve(app: any) {
    this.sellerService.approve(app._id).subscribe(() => {
      app.status = 'approved';
    });
  }

  reject(app: any) {
    this.sellerService.reject(app._id).subscribe(() => {
      app.status = 'rejected';
    });
  }

  delete(app: any) {
    this.sellerService.deleteApplication(app._id).subscribe(() => {
      this.applications = this.applications.filter((a) => a._id !== app._id);
    });
  }
}
