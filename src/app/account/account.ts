import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-account',
  standalone: true,
  imports: [CommonModule, RouterLink, TranslateModule],
  templateUrl: './account.html',
  styleUrls: ['./account.css']  
})
export class Account {
  showAnimation = true;
  sidebarOpen = false;
  userName: string = 'Loading...';

  constructor(
    private router: Router,
    private translate: TranslateService
  ) {}

  ngOnInit() {
    setTimeout(() => {
      this.showAnimation = false;
    }, 4500);

    this.userName = localStorage.getItem('userName') || this.translate.instant('ACCOUNT.GUEST');
  }

  toggleSidebar() {
    this.sidebarOpen = !this.sidebarOpen;
  }

  logout() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userName');
    this.router.navigate(['/login']);
  }

  goToPayments() {
    this.router.navigate(['/payments']);
  }

  goToBills() {
    this.router.navigate(['/bills']);
  }

  editProfile() {
    this.router.navigate(['/edit-profile']);
  }
}


