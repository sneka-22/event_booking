import { CanActivate, CanActivateFn, Router } from '@angular/router';   
import { Injectable } from '@angular/core';
import { Auth } from './services/auth';
@Injectable({
  providedIn: 'root'
})
export class adminGuard implements CanActivate {
 constructor(private authService: Auth, private router: Router) {}

  canActivate(): boolean {
 const user = this.authService.getUser();
 console.log('user :', user);
  if (user && user.role === 'admin') {
      return true;
    } else {
      this.router.navigate(['/events']);
      return false;
    }
  }
};
