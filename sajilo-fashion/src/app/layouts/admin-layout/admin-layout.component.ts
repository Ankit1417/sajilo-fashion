import { Component, OnInit } from '@angular/core';
import { SellerService } from '../../services/seller.service';

@Component({
  selector: 'app-admin-layout',
  templateUrl: './admin-layout.component.html',
  styleUrls: ['./admin-layout.component.css']
})
export class AdminLayoutComponent implements OnInit {

  pendingApplications:number = 0;

  constructor(private sellerService: SellerService) {}

  ngOnInit(): void {

    this.loadPendingApplications();

  }

  loadPendingApplications(){

    this.sellerService.getApplications()
    .subscribe((apps:any)=>{

      this.pendingApplications =
      apps.filter((a:any)=>a.status === "pending").length;

    });

  }

}