import { Routes } from '@angular/router';
import { authGuard } from './auth-guard';

import { Biller } from './biller/biller';
import { Home } from './home/home';
import { Register } from './register/register';
import { Login } from './login/login';
import { Account } from './account/account';
import { Services2 } from './services2/services2';
import { Bill } from './bill/bill';
import { Payments } from './payments/payments';
import { CompanyService } from './company-service/company-service';
import { PaymentsList } from './payments-list/payments-list';




//* ,canActivate: [authGuard]


export const routes: Routes = [
  { path: 'home', component: Home }, 
  { path: 'service', component: CompanyService },


  { path: 'biller', component: Biller, canActivate: [authGuard] },
  { path: 'register', component: Register },
  { path: 'login', component: Login },
  { path: 'account', component: Account, canActivate: [authGuard] },
  { path: 'services', component: Services2, canActivate: [authGuard] },
  { path: 'bill', component: Bill , canActivate: [authGuard]},
  { path: 'payments', component: Payments, canActivate: [authGuard] },
  { path: 'paymentsList', component: PaymentsList, canActivate: [authGuard] },
  



  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: '**', redirectTo: 'home' }
];
