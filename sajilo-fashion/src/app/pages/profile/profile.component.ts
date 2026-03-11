import { Component, OnInit } from '@angular/core';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
})
export class ProfileComponent implements OnInit {
  user: any = {};
  editing = false;

  constructor(private userService: UserService) {}

  ngOnInit() {
    this.userService.getProfile().subscribe((res: any) => {
      this.user = res;
    });
  }

  enableEdit() {
    this.editing = true;
  }

  saveProfile() {
    this.userService.updateProfile(this.user).subscribe((res: any) => {
      this.user = res;
      this.editing = false;
    });
  }
}
