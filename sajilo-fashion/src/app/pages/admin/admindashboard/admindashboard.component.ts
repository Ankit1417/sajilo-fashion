import { Component } from '@angular/core';
import { AdminService } from '../../../services/admin.service';

@Component({
selector: 'app-admin-dashboard',
templateUrl: './admindashboard.component.html'
})
export class AdminDashboardComponent {

stats:any={};

constructor(private adminService:AdminService){}

ngOnInit(){

this.adminService.getDashboardStats()
.subscribe((res:any)=>{

this.stats=res;

});

}

}