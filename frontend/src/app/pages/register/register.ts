import {Component, signal} from '@angular/core';
import {HttpErrorResponse} from '@angular/common/http';
import {Router, RouterLink, RouterLinkActive} from '@angular/router';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {LoginService, RegisterData} from '../../services/login.service';
import {Toast, ToastType} from '../../shared/toast/toast';
import {AuthService} from '../../services/auth.service';

@Component(
  {
    selector: 'app-register',
    imports: [RouterLink, RouterLinkActive, ReactiveFormsModule, Toast],
    templateUrl: './register.html',
    styleUrl: './register.css',
  }
)

export class Register {
  showPassword = false;
  showConfirmPassword = false;
  registerToast = signal('');
  registerToastType: ToastType = 'error';
  private toastTimeout: ReturnType<typeof setTimeout> | undefined;

  registerForm = new FormGroup({
    cpf: new FormControl('', {nonNullable: true, validators: [Validators.required]}),
    phone: new FormControl('', {nonNullable: true, validators: [Validators.required]}),
    name: new FormControl('', {nonNullable: true, validators: [Validators.required]}),
    lastName: new FormControl('', {nonNullable: true, validators: [Validators.required]}),
    email: new FormControl('', {nonNullable: true, validators: [Validators.required, Validators.email]}),
    cep: new FormControl('', {nonNullable: true, validators: [Validators.required]}),
    road: new FormControl('', {nonNullable: true, validators: [Validators.required]}),
    houseNumber: new FormControl('', {nonNullable: true, validators: [Validators.required]}),
    complement: new FormControl('', {nonNullable: true}),
    password: new FormControl('', {nonNullable: true, validators: [Validators.required]}),
    confirmPassword: new FormControl('', {nonNullable: true, validators: [Validators.required]}),
    cadunico: new FormControl('', {nonNullable: true, validators: [Validators.required]}),
  });

  constructor(private loginService: LoginService, private authService: AuthService, private router: Router) {}

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  toggleConfirmPassword(): void {
    this.showConfirmPassword = !this.showConfirmPassword;
  }

  onSubmit(): void {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      this.showToast('Preencha os campos obrigatórios.', 'warning');
      return;
    }

    this.registerToast.set('');
    clearTimeout(this.toastTimeout);
    const formData = this.registerForm.getRawValue();
    const cpf = formData.cpf.replace(/\D/g, '');
    const phone = formData.phone.replace(/\D/g, '');
    const cep = formData.cep.replace(/\D/g, '');
    const cadunico = formData.cadunico.replace(/\D/g, '');
    const registerData: RegisterData = {
      cpf: cpf,
      phone: phone,
      name: formData.name,
      lastName: formData.lastName,
      email: formData.email,
      cep: cep,
      road: formData.road,
      houseNumber: formData.houseNumber,
      complement: formData.complement,
      passwordHash: formData.password,
      cadunico: cadunico,
    };

    this.loginService.register(registerData).subscribe({
      next: () => {
        this.showToast('Conta criada com sucesso.', 'success');

        this.loginService.login({cpf: cpf, password: formData.password}).subscribe({
          next: (response) => {
            this.authService.setToken(response.token);
            this.router.navigate(['/appointments']);
          },
          error: () => {
            this.router.navigate(['/login']);
          },
        });
      },
      error: (error: HttpErrorResponse) => {
        let message = 'Não foi possível criar a conta. Verifique os dados.';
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
    this.registerToastType = type;
    this.registerToast.set(message);
    clearTimeout(this.toastTimeout);
    this.toastTimeout = setTimeout(() => this.registerToast.set(''), 5000);
  }

  dismissToast(): void {
    clearTimeout(this.toastTimeout);
    this.registerToast.set('');
  }
}
