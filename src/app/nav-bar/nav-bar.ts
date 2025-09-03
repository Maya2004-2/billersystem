import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { AuthService } from '../services/auth';

// استيراد مكتبة الترجمة
import { TranslateModule, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-nav-bar',
  standalone: true,
  imports: [CommonModule, RouterLink, TranslateModule],
  templateUrl: './nav-bar.html',
  styleUrls: ['./nav-bar.css']
})
export class NavBarComponent {
  drawerOpen = false;

  constructor(
    private authService: AuthService,
    private router: Router,
    private translate: TranslateService
  ) {}

  get isAuthenticated(): boolean {
    return localStorage.getItem('isLoggedIn') === 'true' &&
           localStorage.getItem('otpVerified') === 'true';
  }

  logout(): void {
    this.authService.logout();
  }

  toggleDrawer() {
    this.drawerOpen = !this.drawerOpen;
  }


selectedLang = 'en'; // اللغة الافتراضية

switchLanguage(lang: string) {
  this.selectedLang = lang;
  this.translate.use(lang);
}

  
}
