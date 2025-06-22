import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { CanActivateFn } from '@angular/router';
import { Observable, of } from 'rxjs';
import { AuthenticationService } from '../services/authentication/authentication.service';

export const authGuard: CanActivateFn = (route, state): Observable<boolean> => {
  const authenticationService = inject(AuthenticationService);
  const router = inject(Router);

  // Get current access token
  const jwtToken = authenticationService.authToken;

  // Check the token is available
  if (jwtToken) {
    // Check the token is activated
    return new Observable((observer) => {
      authenticationService.validate().subscribe({
        next: (access: boolean) => {
          if (access) {
            // Token activated && Backend enabled
            observer.next(true);
            observer.complete();
          } else {
            // Token activated && Backend blocked
            router.navigate(['/account/login'], {
              queryParams: { returnUrl: state.url },
            });
            observer.next(false);
            observer.complete();
          }
        },
        error: (err) => {
          // Token available but expired
          console.log(err);

          router.navigate(['/account/login'], {
            queryParams: { returnUrl: state.url },
          });
          observer.next(false);
          observer.complete();
        },
      });
    });
  } else {
    // No token available
    router.navigate(['/account/login'], {
      queryParams: { returnUrl: state.url },
    });
    return of(false); // Return an Observable of false
  }
};
