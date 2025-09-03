import { Component, OnInit } from '@angular/core';
import { AuthService } from '../services/auth';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

@Component({
  standalone: true, 
  imports: [CommonModule ,FormsModule ,TranslateModule],
  selector: 'app-bills',
  templateUrl: './bill.html',
  styleUrls: ['./bill.css']
})
export class Bill implements OnInit {
  bills: any[] = [];
  userId: string = '';

  constructor(private authService: AuthService, private router: Router ,  private translate: TranslateService ) {}  // اضفت Router هنا

  ngOnInit(): void {
    this.userId = localStorage.getItem('userId') || '';
    if (this.userId) {
      this.authService.getUserBills(this.userId).subscribe({
        next: (res) => (this.bills = res),
        error: (err) => console.error('Error fetching bills', err),
      });
    }
  }

  payBill(ref: string) {
    this.router.navigate(['/payments'], { queryParams: { ref } });
  }

  searchRef: string = '';
searchedBill: any = null;
searchError: string = '';

searchBill() {
  this.searchedBill = null;
  this.searchError = '';

  if (!this.searchRef.trim()) {
    this.searchError = 'Please enter a bill reference to search.';
    return;
  }

  this.authService.getBillByReference(this.searchRef.trim()).subscribe({
    next: (bill) => {
      this.searchedBill = bill;
    },
    error: (err) => {
      this.searchError = 'Bill not found or error fetching the bill.';
      console.error(err);
    }
  });
}

clearSearch() {
  this.searchedBill = null;
  this.searchRef = '';
  this.searchError = '';
}


}
