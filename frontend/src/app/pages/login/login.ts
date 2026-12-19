import {Component, signal} from '@angular/core';
import {HttpErrorResponse} from '@angular/common/http';
import {Router, RouterLink} from '@angular/router';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {LoginService} from '../../services/login.service';
import {AuthService} from '../../services/auth.service';
import {Toast, ToastType} from '../../shared/toast/toast';

@Component({
  selector: 'app-login',
  imports: [RouterLink, ReactiveFormsModule, Toast],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  showPassword = false;
  loginToast = signal('');
  loginToastType: ToastType = 'error';
  private toastTimeout: ReturnType<typeof setTimeout> | undefined;

  constructor(private loginService: LoginService, private authService: AuthService, private router: Router) {}

  loginForm = new FormGroup({
    cpf: new FormControl('', {nonNullable: true, validators: [Validators.required]}),
    password: new FormControl('', {nonNullable: true, validators: [Validators.required]}),
  });

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  onSubmit(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      this.showToast('Preencha CPF e senha.', 'warning');
      return;
    }

    this.dismissToast();

    this.loginService.login(this.loginForm.getRawValue()).subscribe({
      next: (response) => {
        this.authService.setToken(response.token);
        this.router.navigate(['/appointments']);
      },
      error: (error: HttpErrorResponse) => {
        let message = 'Não foi possível entrar. Verifique os dados.';
        if (error.error && error.error.message) {
          message = error.error.message;
        }
        if (error.status == 0 || error.status >= 500) {
          message = 'Erro no servidor. Tente novamente mais tarde.';
        }
        this.showToast(message, 'error');
      },
    });
  }

  private showToast(message: string, type: ToastType): void {
    this.loginToastType = type;
    this.loginToast.set(message);
    clearTimeout(this.toastTimeout);
    this.toastTimeout = setTimeout(() => this.loginToast.set(''), 5000);
  }

  dismissToast(): void {
    clearTimeout(this.toastTimeout);
    this.loginToast.set('');
  }
}
