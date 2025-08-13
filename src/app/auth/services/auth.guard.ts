import { Injectable } from '@angular/core';
import { CanActivate, Router, UrlTree } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthGuard implements CanActivate {
  constructor(private router: Router) {}

  canActivate(): boolean | UrlTree {
    const token = localStorage.getItem('token');

    if (token) {
      return true;
    }

    return this.router.createUrlTree(['/auth/login']);
  }

  redirectIfLoggedIn(): UrlTree | null {
    const token = localStorage.getItem('token');
    return token ? this.router.createUrlTree(['/articles']) : null;
  }
}
