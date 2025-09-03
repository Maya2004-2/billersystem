import { Component, OnInit } from '@angular/core';
import { AuthService } from '../services/auth';  // تأكد من المسار صحيح
import { CommonModule } from '@angular/common';
import { TranslateService } from '@ngx-translate/core';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  standalone: true,
  imports: [CommonModule , TranslateModule],
  selector: 'app-services',
  templateUrl: './services2.html',
  styleUrls: ['./services2.css']
})
export class Services2 implements OnInit {
  services: any[] = [];
  errorMessage = '';

  constructor(private AuthService: AuthService ) {}

  ngOnInit(): void {
    this.AuthService.getAllServices().subscribe({
      next: (data) => {
        this.services = data;
      },
      error: (err) => {
        console.error('Error:', err);
        this.errorMessage = 'Failed to fetch services.';
      }
    });
  }
}
