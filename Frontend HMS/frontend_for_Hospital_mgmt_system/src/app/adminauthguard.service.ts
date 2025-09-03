import { Injectable } from '@angular/core';
import {
  CanActivate,
  Router,
  UrlTree
} from '@angular/router';
import { Observable } from 'rxjs';
import { AdminauthService } from './adminauth.service';

@Injectable({
  providedIn: 'root'
})
export class AdminauthguardService implements CanActivate {

  constructor(
    private adminAuthService: AdminauthService,
    private router: Router
  ) {}

  canActivate():
    boolean | UrlTree | Observable<boolean | UrlTree> | Promise<boolean | UrlTree> {

    if (this.adminAuthService.isUserLoggedIn())
    {
      return true;
    } else {
      // redirect to login page
      return this.router.createUrlTree(['adlogin']);
    }
  }
}
