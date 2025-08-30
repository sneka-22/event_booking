import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIcon } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { passwordMatchValidator } from '../password-match.validator';

@Component({
  selector: 'app-user-signup',
  imports: [MatCardModule,ReactiveFormsModule,MatInputModule,MatButtonModule,MatIcon],
  templateUrl: './user-signup.html',
  styleUrl: './user-signup.scss'
})
export class UserSignup implements OnInit {
signupForm!:FormGroup
  hide = true; 
  Confirmhide=true;
  constructor(){}
ngOnInit(): void {

  this.signupForm=new FormGroup({
   userName: new FormControl(null,[Validators.required]),
   email: new FormControl(null,[Validators.required, Validators.email]),
   phone:new FormControl(null),
     password: new FormControl(null,[Validators.required,Validators.minLength(8)]),
   confirmPassword: new FormControl(null,[Validators.required]),

  },
  {
    validators:passwordMatchValidator('password','confirmPassword')
  }
);
}

}
