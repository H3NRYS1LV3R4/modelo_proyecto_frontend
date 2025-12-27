import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { JwtUtil } from '../util/jwt-util';
import { Token } from '@angular/compiler';

export const authGuard: CanActivateFn = (route, state) => {

  const router = inject(Router);

  const token = sessionStorage.getItem('token');

  if (JwtUtil.isTokenValid(token)) {
    return true;
  }

  return router.createUrlTree(['/login']);
};
