import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = () => {

  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isLoggedIn()) {
    return true;
  }

  router.navigate(['/login']);
  return false;
};




// CanActivateFn is a functional route guard in Angular used to control access to routes.
//  It executes before route navigation and returns true to allow access or false (or a redirect) to block access. It commonly checks authentication and authorization before loading a page.