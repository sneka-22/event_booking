import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Auth } from '../services/auth';
import { ActivatedRoute } from '@angular/router';
import { passwordMatchValidator } from '../password-match.validator';
import { MatButtonModule } from '@angular/material/button';
import { MatFormField, MatInputModule, MatLabel } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-change-password',
  imports: [MatCardModule,ReactiveFormsModule,MatLabel,MatFormField,MatInputModule,MatButtonModule],
  templateUrl: './change-password.html',
  styleUrl: './change-password.scss'
})
export class ChangePassword implements OnInit {
  passwordForm!:FormGroup;
  token:string|null=null;
  isLoggedIn=false;
  constructor(private authService:Auth,
    private route:ActivatedRoute
  ){}
  ngOnInit(): void {
    this.isLoggedIn=this.authService.isLoggedIn();
    this.token=this.route.snapshot.queryParamMap.get('token');
    this.passwordForm=new FormGroup({
      currentPassword:new FormControl(null),
      newPassword:new FormControl(null,[Validators.required,Validators.minLength(8)]),
      confirmPassword:new FormControl(null,[Validators.required])
    },
      {
        validators:passwordMatchValidator('password','confirmPassword')
      });
  }

}
