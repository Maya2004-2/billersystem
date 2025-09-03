import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { AuthService } from '../services/auth'; // تأكد من مسار السيرفس
import { Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule ,TranslateModule],
  templateUrl: './register.html',
  styleUrls: ['./register.css']
})
export class Register {
  step = 1;

  user = {
    fullName: '',
    email: '',
    password: '',
    phoneNumber: '',
    phoneCountryCode: '',
    idType: '',
    idNumber: ''
  };

  otp = '';
  message = '';
  loading = false;

constructor(private authService: AuthService, private router: Router) {}

onSubmit(regForm: NgForm) {
  if (regForm.invalid) return;

  this.loading = true;
  this.message = '';

  this.authService.register(this.user).subscribe({
    next: () => {
      this.message = "✅ Registration successful! Redirecting to login...";
      setTimeout(() => {
        this.router.navigate(['/login']);
      }, 1500); 
    },
error: (err) => {
  // Check if error response contains a success message
  if (err.error?.text?.includes('User registered successfully')) {
    this.message = "✅ Registration successful! Redirecting to login...";
    setTimeout(() => {
      this.router.navigate(['/login']);
    }, 3000);
  } else {
    this.message = "❌ Registration failed: " + JSON.stringify(err.error);
  }
  this.loading = false;
}

  });
}

  getFlagUrl(code: string): string {
    const map: { [key: string]: string } = {
      '+1': 'us',
      '+44': 'gb',
      '+20': 'eg',
      '+966': 'sa',
      '+971': 'ae',
    };
    const countryCode = map[code] || '';
    return countryCode ? `https://flagcdn.com/w40/${countryCode}.png` : '';
  }

  verifyOtp() {
    this.loading = true;
    this.message = '';
    this.authService.verifyOtp(this.user.email, this.otp).subscribe({
      next: () => {
        this.message = '✅ تم التحقق من الكود بنجاح!';
        this.loading = false;
      },
      error: () => {
        this.message = '❌ كود خاطئ أو منتهي الصلاحية.';
        this.loading = false;
      }
    });
  }
}
