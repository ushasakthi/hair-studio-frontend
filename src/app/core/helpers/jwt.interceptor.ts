import { HttpEvent, HttpHandlerFn, HttpRequest } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthenticationService } from '../services/authentication/authentication.service';
import { inject } from '@angular/core';

export function jwtInterceptor(
  request: HttpRequest<unknown>,
  next: HttpHandlerFn
): Observable<HttpEvent<unknown>> {
  const jwtToken = inject(AuthenticationService).authToken;

  if (jwtToken) {
    request = request.clone({
      setHeaders: {
        Authorization: `Bearer ${jwtToken}`,
      },
    });
  }

  return next(request);
}
