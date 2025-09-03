import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);

  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
  const otpVerified = localStorage.getItem('otpVerified') === 'true';

  console.log('✅ AuthGuard: isLoggedIn =', isLoggedIn);
  console.log('✅ AuthGuard: otpVerified =', otpVerified);

  if (isLoggedIn && otpVerified) {
    return true;
  } else {
    console.log('✅ AuthGuard: Redirecting to /login');
    router.navigate(['/login']);
    return false;
  }
};
