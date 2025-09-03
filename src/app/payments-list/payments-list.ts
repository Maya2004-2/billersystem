import { Component, OnInit } from '@angular/core';
import { CommonModule, JsonPipe, DatePipe } from '@angular/common';
import { AuthService } from '../services/auth'; 


@Component({
  standalone: true,
  imports: [CommonModule, JsonPipe, DatePipe], 
  selector: 'app-payments',
  templateUrl: './payments-list.html',
  styleUrls: ['./payments-list.css']
})
export class PaymentsList implements OnInit {
  payments: any[] = [];
  userId: string | null = null;
  loading = false;
  error: string | null = null;

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.userId = localStorage.getItem('userId');
    if (this.userId) {
      this.fetchPayments(this.userId);
    } else {
      this.error = 'User not found.';
    }
  }

  fetchPayments(userId: string): void {
  this.loading = true;
  this.authService.getUserPayments(userId).subscribe({
    next: (data: any[]) => {
 
      this.payments = data.map(payment => ({
        ...payment,
        paid_at: this.convertArrayToDate(payment.paidAt) 
      }));
      this.loading = false;
    },
    error: (err) => {
      this.error = 'Error loading payments';
      this.loading = false;
      console.error(err);
    }
  });
}

convertArrayToDate(dateArray: number[]): Date {
  return new Date(
    dateArray[0],    
    dateArray[1] - 1,  
    dateArray[2],      
    dateArray[3],     
    dateArray[4],      
    dateArray[5]       
  );
}
 
  }

  

