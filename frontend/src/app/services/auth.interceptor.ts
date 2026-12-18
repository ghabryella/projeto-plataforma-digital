import {HttpInterceptorFn} from '@angular/common/http';
import {inject} from '@angular/core';
import {AuthService} from './auth.service';

export const authInterceptor: HttpInterceptorFn = (request, next) => {
  const authService = inject(AuthService);
  const token = authService.getToken();
  const isLoginRequest = request.url.endsWith('/login');
  const isPasswordRecoveryRequest = request.url.endsWith('/user/recovery');

  if (!token || isLoginRequest || isPasswordRecoveryRequest) {
    return next(request);
  }

  return next(request.clone({
    setHeaders: {
      Authorization: `Bearer ${token}`,
    },
  }));
};
