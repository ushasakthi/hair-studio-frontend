import { HttpEvent, HttpHandlerFn, HttpRequest } from '@angular/common/http';
import { catchError, Observable, throwError } from 'rxjs';
import { AuthenticationService } from '../services/authentication/authentication.service';
import { inject } from '@angular/core';
import Swal from 'sweetalert2';
import { Router } from '@angular/router';

export function errorInterceptor(
  request: HttpRequest<unknown>,
  next: HttpHandlerFn
): Observable<HttpEvent<unknown>> {
  const router = inject(Router);
  const authenticationService = inject(AuthenticationService);

  return next(request).pipe(
    catchError((err) => {
      if (err.status === 0) {
        Swal.fire({
          icon: 'error',
          title: 'Network Error',
          text: 'Unable to connect to the server. Please check your internet connection.',
        });
      } else if (err.status === 404) {
        Swal.fire({
          icon: 'error',
          title: 'Not Found',
          text: 'The requested resource was not found.',
        });
        router.navigate(['/not-found-error']);
      } else if (err.status === 500) {
        Swal.fire({
          icon: 'error',
          title: 'Internal Server Error',
          text: 'An internal server error occurred. Please try again later.',
        });
        router.navigate(['/server-error']);
      } else if (err.status === 401) {
        authenticationService.logout();
        Swal.fire({
          icon: 'warning',
          title: 'Session Expired',
          text: 'Your session has expired. Please log in again.',
        });
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Error!',
          text: err.error.message || err.statusText,
        });
      }

      const error = err.error.message || err.statusText;
      return throwError(() => new Error(error));
    })
  );
}
