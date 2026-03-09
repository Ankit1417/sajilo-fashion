import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
selector: 'app-signup',
templateUrl: './signup.component.html'
})
export class SignupComponent {

user:any = {
name:'',
email:'',
password:''
};

constructor(
private auth:AuthService,
private router:Router
){}

signup(){

this.auth.signup(this.user).subscribe((res:any)=>{

alert("Account created successfully");

this.router.navigate(['/login']);

});

}

}