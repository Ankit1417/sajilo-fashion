import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject } from 'rxjs';

@Injectable({
providedIn: 'root'
})
export class AuthService {

API = "http://localhost:5000/api/auth";

private userRole = new BehaviorSubject<string | null>(localStorage.getItem("role"));
currentRole$ = this.userRole.asObservable();

constructor(private http:HttpClient){}

signup(data:any){
return this.http.post(`${this.API}/signup`,data);
}

login(data:any){
return this.http.post(`${this.API}/login`,data);
}

setLogin(role:string){
localStorage.setItem("role",role);
this.userRole.next(role);
}

logout(){
localStorage.clear();
this.userRole.next(null);
}

}