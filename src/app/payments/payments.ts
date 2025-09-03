import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../services/auth';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';


@Component({
  standalone: true,
  imports: [CommonModule, FormsModule],
  selector: 'app-payment',
  templateUrl: './payments.html',
  styleUrls: ['./payments.css']
})
export class Payments implements OnInit {
  isSubmitting: boolean = false; 
  accountReference: string = '';
  cardNumber: string = '';
  cardExpiry: string = '';
  cvv: string = '';
  message: string = '';
  isSuccess: boolean = false;
  isLoading: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.accountReference = params['ref'] || '';
    });
  }

  submitPayment() {
    const userId = localStorage.getItem('userId');
    if (!userId || !this.accountReference) {
      this.message = 'Invalid session or missing account reference';
      this.isSuccess = false;
      return;
    }

    this.isLoading = true;

    const body = new URLSearchParams();
    body.set('userId', userId);
    body.set('cardNumber', this.cardNumber);
    body.set('cardExpiry', this.cardExpiry);
    body.set('cvv', this.cvv);

    this.authService.payBillWithForm(this.accountReference, body.toString()).subscribe({
      next: () => {
        this.isSuccess = true;
        this.message = '✅ Payment successful!';
      },
error: (err) => {
  this.isSuccess = false;

  let errorMessage = 'Payment failed';
  if (err.error) {
    if (typeof err.error === 'string') {
      errorMessage = err.error;
    } else if (typeof err.error === 'object') {
      // حاول تلاقي خاصية error أو message داخل الكائن
      errorMessage = err.error.error || err.error.message || JSON.stringify(err.error);
    }
  } else if (err.message) {
    errorMessage = err.message;
  }

  this.message = '❌ Payment failed: ' + errorMessage;
},

      complete: () => {
        this.isLoading = false;
      }
    });
  }
}
