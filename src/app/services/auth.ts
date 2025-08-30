import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { jwtDecode } from 'jwt-decode';

interface JwtPayload {
  role: string;
  exp: number;
}
@Injectable({
  providedIn: 'root'
})
export class Auth {
  constructor(private http:HttpClient){}
  isLoggedIn(): any {
    // return !!localStorage.getItem('authToken'); 
    return {username:"Sneka G",role:"admin"}
  }
login(credentials: { userName: string|null; password: string|null }) {
    return this.http.post<{ token: string }>('this.apiUrl', credentials);
  }
  logout() {
    localStorage.removeItem('authToken');
  }
  setToken(token: string) {
    localStorage.setItem('authToken', token);
  }

  getToken() {
    // return localStorage.getItem('authToken');
    return {username:"Sneka G",role:"admin"}
  }
  getUser() {
    const token = this.getToken();
    console.log('token :', token);
    if (!token) return null;
    try {
      // const decoded = jwtDecode<JwtPayload>(token);
      // return { role: decoded.role };
      return token;
    } catch {
      return null;
    }
  }
}
