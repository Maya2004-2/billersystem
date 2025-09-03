import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth';
import { RouterLink } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { TranslateModule } from '@ngx-translate/core';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink ,TranslateModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {
  step = 1;
  loading = false;
  message = '';

  credentials = {
    email: '',
    password: ''
  };

  otp: string[] = ['', '', '', ''];

  constructor(private authService: AuthService, private router: Router, private translate: TranslateService) {}

  onLogin(form: NgForm) {
    if (form.invalid) return;

    this.loading = true;
    this.message = '';
    this.otp = ['', '', '', ''];
    this.step = 1;

    this.authService.login(this.credentials).subscribe({
      next: () => {
        localStorage.setItem('isLoggedIn', 'true');

        this.authService.sendOtp(this.credentials.email).subscribe({
          next: () => {
            this.message = this.translate.instant('LOGIN.OTP_SENT');
          },
          error: (err) => {
            console.error('OTP send error:', err);
          }
        });

        this.step = 2;
        this.loading = false;
      },
      error: (err) => {
        const errorText = err.error?.message || err.error?.text || err.message || '';
        const statusCode = err.status;

        if (statusCode === 401) {
          this.message = this.translate.instant('LOGIN.ERROR_INCORRECT');
        } else if (statusCode === 404) {
          this.message = this.translate.instant('LOGIN.ERROR_NOT_FOUND');
        } else if (errorText.includes('Login successful')) {
          localStorage.setItem('isLoggedIn', 'true');
          this.authService.sendOtp(this.credentials.email).subscribe();
          this.message = this.translate.instant('LOGIN.OTP_SENT');
          this.step = 2;
        } else {
          this.message = this.translate.instant('LOGIN.ERROR_FAILED') + ': ' + errorText;
        }

        this.loading = false;
      }
    });
  }

  autoFocus(index: number, event: any) {
    const input = event.target;
    const value = input.value;

    if (value.length > 1) {
      this.otp = value.slice(0, 4).split('');
      setTimeout(() => {
        (document.querySelectorAll('.otp-container input')[3] as HTMLInputElement)?.focus();
      });
      return;
    }

    if (value && index < 3) {
      const next = document.querySelectorAll('.otp-container input')[index + 1] as HTMLInputElement;
      next?.focus();
    }

    if (!value && index > 0 && event.inputType === 'deleteContentBackward') {
      const prev = document.querySelectorAll('.otp-container input')[index - 1] as HTMLInputElement;
      prev?.focus();
    }
  }

  handlePaste(event: ClipboardEvent) {
    event.preventDefault();
    const pasted = event.clipboardData?.getData('text') || '';
    if (pasted.length === 4 && /^\d{4}$/.test(pasted)) {
      this.otp = pasted.split('');
      setTimeout(() => {
        (document.querySelectorAll('.otp-container input')[3] as HTMLInputElement)?.focus();
      });
    }
  }

  onVerifyOtp() {
    const code = this.otp.join('').trim();

    if (code.length < 4) {
      this.message = this.translate.instant('OTP.ERROR_INCOMPLETE');
      return;
    }

    this.loading = true;
    this.message = '';

    this.authService.verifyOtp(this.credentials.email, code).subscribe({
      next: (res: any) => {
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('otpVerified', 'true');
        localStorage.setItem('userId', res.id);
        localStorage.setItem('userName', res.fullName);
        localStorage.setItem('userEmail', res.emailAddr);

        this.message = this.translate.instant('OTP.SUCCESS_REDIRECT');
        setTimeout(() => this.router.navigate(['/account']), 1500);
      },
      error: (err) => {
        const errorText = err.error?.message || err.error?.text || err.message || '';
        const statusCode = err.status;

        if (statusCode === 400) {
          this.message = this.translate.instant('OTP.ERROR_INVALID');
        } else if (statusCode === 401) {
          this.message = this.translate.instant('OTP.ERROR_UNAUTHORIZED');
        } else if (errorText.includes('OTP verified successfully')) {
          localStorage.setItem('isLoggedIn', 'true');
          localStorage.setItem('otpVerified', 'true');
          this.message = this.translate.instant('OTP.SUCCESS_REDIRECT');
          setTimeout(() => this.router.navigate(['/account']), 1500);
        } else {
          this.message = this.translate.instant('OTP.ERROR_FAILED') + ': ' + errorText;
        }

        this.loading = false;
      }
    });
  }
}
