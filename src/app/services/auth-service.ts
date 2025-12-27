import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { TokenDto } from '../dto/token-dto';
import { LoginDto } from '../dto/login-dto';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  
  private readonly baseUrl: string = 'http://localhost:9080/auth';

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  login(dto: LoginDto): Observable<TokenDto> {
    return this.http.post<TokenDto>(`${this.baseUrl}/login`, dto);
  }

  logout(): void {
    sessionStorage.removeItem('token');
    this.router.navigate(['/login']);
  }

}
