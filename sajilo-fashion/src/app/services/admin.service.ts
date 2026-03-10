import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
providedIn: 'root'
})
export class AdminService {

API="http://localhost:5000/api/admin";

constructor(private http:HttpClient){}

getDashboardStats(){
return this.http.get(`${this.API}/dashboard`);
}

}