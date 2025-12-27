import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth-service';
import { Router } from '@angular/router';
import { LoginDto } from '../../dto/login-dto';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  public loginDto = signal<LoginDto>(new LoginDto());

  constructor(
    public service: AuthService,
    public router: Router
  ) {}

  login(): void {
    this.service.login(this.loginDto()).subscribe({
      next: token => {
        sessionStorage.setItem('token', token.token);
        this.router.navigate(['/home']);
      },
      error: error => console.log('Problemas al loguear', error)
    });
  }

}
