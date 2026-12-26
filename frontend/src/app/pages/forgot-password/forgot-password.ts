import {Component, ChangeDetectorRef, OnInit, signal} from '@angular/core';
import {Router, RouterLink, RouterLinkActive} from '@angular/router';
import {FormsModule} from '@angular/forms';
import {Toast, ToastType} from '../../shared/toast/toast';
import {AuthService} from '../../services/auth.service';

@Component({
  imports: [RouterLink, RouterLinkActive, FormsModule, Toast],
  selector: 'app-forgot-password',
  styleUrl: './forgot-password.css',
  templateUrl: './forgot-password.html',
})
export class ForgotPassword implements OnInit {
  cpf = '';
  verificationCode = '';
  forgotToast = signal('');
  forgotToastType: ToastType = 'error';
  private toastTimeout: ReturnType<typeof setTimeout> | undefined;

  constructor(private changeDetector: ChangeDetectorRef, private router: Router, private authService: AuthService) {}

  ngOnInit(): void {
    if (this.authService.isLoggedIn()) {
      this.router.navigate(['/confirm-password']);
    }
  }

  sendCode(): void {
    if (this.cpf.trim() == '') {
      this.showToast('Digite o CPF primeiro.', 'warning');
      return;
    }

    this.verificationCode = '';
    this.showToast('Código enviado para o telefone cadastrado.', 'success');

    setTimeout(() => {
      this.verificationCode = '1234';
      this.changeDetector.detectChanges();
    }, 2000);
  }

  goToConfirmPassword(): void {
    if (this.cpf.trim() == '' || this.verificationCode.trim() == '') {
      this.showToast('Preencha o CPF e o código.', 'warning');
      return;
    }

    localStorage.setItem('recoveryCpf', this.cpf.replace(/\D/g, ''));
    this.router.navigate(['/confirm-password']);
  }

  showToast(message: string, type: ToastType): void {
    this.forgotToastType = type;
    this.forgotToast.set(message);
    clearTimeout(this.toastTimeout);
    this.toastTimeout = setTimeout(() => this.forgotToast.set(''), 5000);
  }

  dismissToast(): void {
    clearTimeout(this.toastTimeout);
    this.forgotToast.set('');
  }
}
