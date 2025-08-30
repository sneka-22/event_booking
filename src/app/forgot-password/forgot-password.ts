import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormField, MatInputModule, MatLabel } from '@angular/material/input';

@Component({
  selector: 'app-forgot-password',
  imports: [MatCardModule,ReactiveFormsModule,MatLabel,MatFormField,MatInputModule,MatButtonModule],
  templateUrl: './forgot-password.html',
  styleUrl: './forgot-password.scss'
})
export class ForgotPassword implements OnInit {
forgotPassForm!:FormGroup;
ngOnInit(): void {
  this.forgotPassForm=new FormGroup({
    email: new FormControl(null,[Validators.required])
  })
}
}
