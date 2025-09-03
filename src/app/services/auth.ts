import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../environment';
import { CanActivate, Router, UrlTree } from '@angular/router';
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService implements CanActivate {
  private apiBase = environment.apiBaseUrl;

  private registerUrl = `${this.apiBase}/users/register`;
  private otpSendUrl = `${this.apiBase}/otp/send`;
  private otpVerifyUrl = `${this.apiBase}/otp/verify`;
  private loginUrl = `${this.apiBase}/users/login`;
  private baseUrl = `${this.apiBase}/bills`;
  private paymentUrl = `${this.apiBase}/payments`;
  private bankUrl = `${this.apiBase}/bank-accounts`;

  constructor(private http: HttpClient, private router: Router) {}

  register(user: any) {
    return this.http.post(this.registerUrl, user);
  }

  sendOtp(email: string) {
    const body = new URLSearchParams();
    body.set('email', email);

    const headers = new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' });

    return this.http.post(this.otpSendUrl, body.toString(), { headers });
  }

verifyOtp(email: string, code: string) {
  const body = new URLSearchParams();
  body.set('email', email);
  body.set('code', code);

  const headers = new HttpHeaders({
    'Content-Type': 'application/x-www-form-urlencoded',
  });

  return this.http.post(this.otpVerifyUrl, body.toString(), { headers }).pipe(
    tap((res: any) => {
      if (res && res.success) {
        localStorage.setItem('otpVerified', 'true'); // ✅ مهم جداً
      }
    })
  );
}


  login(credentials: { email: string; password: string }): Observable<any> {
    const body = new URLSearchParams();
    body.set('email', credentials.email);
    body.set('password', credentials.password);

    const headers = new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' });

    return this.http.post<any>(this.loginUrl, body.toString(), { headers }).pipe(
      tap((res) => {
        if (res && res.id) {
          localStorage.setItem('isLoggedIn', 'true');
          localStorage.setItem('userId', res.id);
          localStorage.setItem('userName', res.fullName);
          localStorage.setItem('userEmail', res.email);
          localStorage.setItem('userToken', res.token || '');
        }
      })
    );
  }

  logout(): void {
    localStorage.clear();
    this.router.navigate(['/login']);
  }

  isAuthenticated(): boolean {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const token = localStorage.getItem('userToken');
    const otpVerified = localStorage.getItem('otpVerified') === 'true';

    return isLoggedIn && !!token && otpVerified;
  }

  canActivate(): boolean | UrlTree {
    return this.isAuthenticated() ? true : this.router.parseUrl('/login');
  }

  getAllServices(): Observable<any> {
    const url = `${this.apiBase}/services`;
    return this.http.get(url);
  }

  getAllBillers(): Observable<any> {
    const url = `${this.apiBase}/billers`;
    return this.http.get(url);
  }

  getServicesByBillerId(billerId: string): Observable<any> {
    const url = `${this.apiBase}/services/${billerId}`;
    return this.http.get(url);
  }

getUserBills(userId: string): Observable<any> {
  return this.http.get(`${this.baseUrl}/user/${userId}`);
}


  getBillByAccountReference(ref: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/${ref}`);
  }

  payBill(accountReference: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/${accountReference}/pay`, {});
  }

  getUserPayments(userId: string): Observable<any> {
    return this.http.get(`${this.paymentUrl}/user/${userId}`);
  }

  addPayment(data: any): Observable<any> {
    return this.http.post(this.paymentUrl, data);
  }
  // auth.service.ts
getUserBankAccounts(userId: string): Observable<any> {
  return this.http.get(`${this.apiBase}/bank-accounts/user/${userId}`);
}

getBillByReference(ref: string): Observable<any> {
  return this.http.get<any>(`${this.baseUrl}/${ref}`);
}

payBillWithForm(accountReference: string, formBody: string) {
  const headers = new HttpHeaders({
    'Content-Type': 'application/x-www-form-urlencoded'
  });

  return this.http.post(`${this.baseUrl}/${accountReference}/pay`, formBody, {
    headers,
    responseType: 'text'  // <== هنا نخبر Angular أن الرد نصي
  });
}

  getUserById(userId: string): Observable<any> {
    return this.http.get(`${this.apiBase}/users/${userId}`);
  }

  updateUser(userId: string, userData: any): Observable<any> {
    return this.http.put(`${this.apiBase}/users/${userId}`, userData);
  }

  changePassword(userId: string, newPassword: string): Observable<any> {
    return this.http.put(`${this.apiBase}/users/${userId}/change-password`, { newPassword });
  }






}


