import {Component, OnInit, signal} from '@angular/core';
import {Router, RouterLink} from '@angular/router';
import {AuthService} from '../../../services/auth.service';
import {FormsModule} from '@angular/forms';
import {HttpErrorResponse} from '@angular/common/http';
import {UserService} from '../../../services/user.service';
import {Toast, ToastType} from '../../../shared/toast/toast';

@Component({
  imports: [FormsModule, Toast, RouterLink],
  selector: 'app-confirm-password',
  styleUrl: './confirm-password.css',
  templateUrl: './confirm-password.html',
})
export class ConfirmPassword implements OnInit {
  showPassword = false;
  showConfirmPassword = false;
  newPassword = '';
  confirmPassword = '';
  confirmToast = signal('');
  confirmToastType: ToastType = 'error';
  private toastTimeout: ReturnType<typeof setTimeout> | undefined;

  isLoggedIn = false;

  constructor(private userService: UserService, private router: Router, private authService: AuthService) {}

  ngOnInit(): void {
    this.isLoggedIn = this.authService.isLoggedIn();

    if (this.isLoggedIn) {
      this.userService.getUser().subscribe({
        next: (user) => {
          localStorage.setItem('recoveryCpf', user.cpf);
        },
        error: () => {
          this.showToast('Não foi possível carregar seus dados.', 'error');
        },
      });
    }
  }

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  toggleConfirmPassword(): void {
    this.showConfirmPassword = !this.showConfirmPassword;
  }

  resetPassword(): void {
    const cpf = localStorage.getItem('recoveryCpf');

    if (cpf == null || cpf == '') {
      this.router.navigate(['/forgot-password']);
      return;
    }

    if (this.newPassword == '' || this.confirmPassword == '') {
      this.showToast('Preencha os dois campos de senha.', 'warning');
      return;
    }

    if (this.newPassword != this.confirmPassword) {
      this.showToast('As senhas não são iguais.', 'warning');
      return;
    }

    this.userService.recovery(cpf, this.newPassword).subscribe({
      next: () => {
        localStorage.removeItem('recoveryCpf');
        this.authService.logout();
        this.showToast('Senha alterada com sucesso.', 'success');

        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 1500);
      },
      error: (error: HttpErrorResponse) => {
        let message = 'Não foi possível alterar a senha.';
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

  showToast(message: string, type: ToastType): void {
    this.confirmToastType = type;
    this.confirmToast.set(message);
    clearTimeout(this.toastTimeout);
    this.toastTimeout = setTimeout(() => this.confirmToast.set(''), 5000);
  }

  dismissToast(): void {
    clearTimeout(this.toastTimeout);
    this.confirmToast.set('');
  }
}
