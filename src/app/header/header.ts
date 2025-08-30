import { Component } from '@angular/core';
import {MatCardModule} from '@angular/material/card';
import {MatButtonModule} from '@angular/material/button';
import { RouterModule } from '@angular/router';
import { Auth } from '../services/auth';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
@Component({
  selector: 'app-header',
  imports: [MatCardModule,MatButtonModule,RouterModule,CommonModule,MatToolbarModule],
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class Header {
isLoggedIn:any=false
  constructor(public authService:Auth){

  }
  ngOnInit(){
    const res=this.authService.isLoggedIn()
 if (res) {
 console.log('res :', res);
   let nameArray=res.username.split(" ");
    this.isLoggedIn=nameArray[0][0]+nameArray[1][0];
  } else {
    console.log('isLoggedIn :', this.isLoggedIn);
      this.isLoggedIn=false
  }
  }
}
