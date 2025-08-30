import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, RequiredValidator, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { Auth } from '../services/auth';
import { Router, RouterModule } from '@angular/router';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-login',
  imports: [MatCardModule,MatInputModule,MatButtonModule,ReactiveFormsModule,RouterModule,MatIcon],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login implements OnInit {
   loginForm!:FormGroup;
     hide = true; 
   constructor(private authService:Auth,private router:Router){}
  ngOnInit():void
  {
    this.loginForm=new FormGroup({
      Username:new FormControl<string|null>(null,[Validators.required]),
      Password:new FormControl<string|null>(null,[Validators.required])
    });
  
  }
OnLogin()
{
    let credentials:{userName:string|null,password:string|null}={
      userName:this.loginForm.value.Username??null,
      password:this.loginForm.value.Password??null
    }
    this.authService.login(credentials).subscribe({
      next: (res) => {
        this.authService.setToken(res.token); 
        this.router.navigate(['/events']);  
      },
      error: (err) => {
        console.error('Login failed', err);
      }
    });
}
}
