import { inject } from '@angular/core';
import { CanActivateChildFn } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authChildGuard: CanActivateChildFn = (childRoute, state) => {
  console.log('canActivateChild');
  const authService = inject(AuthService);

  return authService.checkLoggedInStatus();
};
