import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DocauthService {

  constructor() { }

  authenticate(username:string,password:string){
    if(username=="bob" && password=="dummy"){
      sessionStorage.setItem('username',username);
      return true;
    }
    else {
      return false;
    }
  }

  isUserLoggedIn(){
    console.log("doctor logged in!!")
    let user = sessionStorage.getItem('username');
    return !(user==null);
  }

  logout(){
    console.log("doctor loggedout !!")
    sessionStorage.removeItem('username');

  }
}
