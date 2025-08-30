import { CanActivate, CanActivateFn } from '@angular/router';   
import { Auth } from '../services/auth';
import { Injectable } from '@angular/core';
@Injectable({
  providedIn: 'root'
})
export class loginGuard implements CanActivate {
 constructor(private authService: Auth) {}

  canActivate(): boolean {
 this.authService.logout();
    return true;
  }
};
