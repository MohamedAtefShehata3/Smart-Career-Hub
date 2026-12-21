import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { environment } from '../../../../environment/environment.development';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly httpClient = inject(HttpClient);
  private readonly router = inject(Router);

  isLogged = signal<boolean>(false);

  signUp(data: object): Observable<any> {
    return this.httpClient.post(environment.baseUrl + `/auth/signup`, data);
  }

  signIn(data: object): Observable<any> {
    return this.httpClient.post(environment.baseUrl + `/auth/signin`, data);
  }

  forgetPassword(data: object): Observable<any> {
    return this.httpClient.post(environment.baseUrl + `/auth/forgetPassword`, data);
  }

  verifyResetCode(data: object): Observable<any> {
    return this.httpClient.post(environment.baseUrl + `/auth/verifyPassword`, data);
  }

  resetPassword(data: object): Observable<any> {
    return this.httpClient.post(environment.baseUrl + `/auth/resetPassword`, data);
  }

  signOut(): void {
    localStorage.removeItem('');
    this.isLogged.set(false);
    this.router.navigate(['/login']);
  }
}
