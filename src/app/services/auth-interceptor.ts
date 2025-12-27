import { HttpErrorResponse, HttpInterceptorFn } from "@angular/common/http";
import { JwtUtil } from "../util/jwt-util";
import { inject } from "@angular/core";
import { AuthService } from "./auth-service";
import { catchError, throwError } from "rxjs";

export const AuthInterceptor: HttpInterceptorFn = (req, next) => {

    const authService = inject(AuthService);
    const token: string = sessionStorage.getItem('token') || '';

    console.log(req.url);

    if (req.url.endsWith('/auth/login')) {
        return next(req);
    }

    if (JwtUtil.isTokenExpired(token)) {
        authService.logout();
        return throwError(() => new Error('Token expirado'));
    }

    if (token) {
        req = req.clone({
            setHeaders: {
                'Authorization': `Bearer ${token}`
            }
        });
    }

    return next(req).pipe(
        catchError((error: HttpErrorResponse) => {
            if (error.status == 401 || error.status == 403) {
                authService.logout();
            }

            return throwError(() => error);
        })
    );
    
}
