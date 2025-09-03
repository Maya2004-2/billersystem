import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../services/auth';

@Component({
  selector: 'app-billers',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './biller.html',
  styleUrls: ['./biller.css']
})
export class Biller implements OnInit {
  billers: any[] = [];
  selectedServices: any[] = [];
  selectedBillerId: string | null = null;

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.fetchBillers();
  }

  fetchBillers(): void {
    this.authService.getAllBillers().subscribe((res) => {
      console.log('✅ Billers data:', res);
      this.billers = res;
    });
  }

  onBillerClick(billerId: string): void {
    this.selectedBillerId = billerId;
    this.authService.getServicesByBillerId(billerId).subscribe((res) => {
      console.log('✅ Services for biller:', res);
      this.selectedServices = res;
    });
  }
}
