import { Injectable } from '@angular/core';
import { SellerApplication } from '../models/seller-application.model';

@Injectable({
  providedIn: 'root'
})
export class SellerService {

  applications: SellerApplication[] = [];

  constructor() {
    const saved = localStorage.getItem('sellerApplications');
    if (saved) {
      this.applications = JSON.parse(saved);
    }
  }

  submitApplication(application: SellerApplication) {
    application.status = 'pending';
    this.applications.push(application);

    localStorage.setItem(
      'sellerApplications',
      JSON.stringify(this.applications)
    );
  }

  getApplications() {
    return this.applications;
  }

}