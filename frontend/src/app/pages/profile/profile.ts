import { Component, OnInit, signal } from '@angular/core';
import {HttpErrorResponse} from '@angular/common/http';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import {RouterLink} from '@angular/router';
import {AuthService} from '../../services/auth.service';
import {EditUserData, UserService} from '../../services/user.service';
import {Toast, ToastType} from '../../shared/toast/toast';
import {RouterLinkActive} from '@angular/router';

interface ProfileData {
  firstName: string;
  lastName: string;
  cpf: string;
  email: string;
  phone: string;
  cep: string;
  street: string;
  number: string;
  complement: string;
}

@Component({
  imports: [ReactiveFormsModule, CommonModule, RouterLink, RouterLinkActive, Toast],
  selector: 'app-profile',
  styleUrl: './profile.css',
  templateUrl: './profile.html',
})
export class Profile implements OnInit {
  constructor(private authService: AuthService, private userService: UserService) {}

  ngOnInit(): void {
    this.loadUser();
  }

  loadUser(): void {
    this.userService.getUser().subscribe({
      next: (user) => {
        this.profileForm.patchValue({
          firstName: user.name,
          lastName: user.lastName,
          cpf: user.cpf,
          email: user.email,
          phone: user.phone,
          cep: user.cep,
          street: user.road,
          number: user.houseNumber,
        });

        if (user.complement != null) {
          this.profileForm.patchValue({complement: user.complement});
        }
      },
      error: (error) => {
        console.log('erro ao carregar usuario', error);
      },
    });
  }

  logout(): void {
    this.authService.logout();
  }

  profileForm = new FormGroup({
    firstName: new FormControl({value: '', disabled: true}, {nonNullable: true}),
    lastName: new FormControl({value: '', disabled: true}, {nonNullable: true}),
    cpf: new FormControl({value: '', disabled: true}, {nonNullable: true}),
    email: new FormControl('', {nonNullable: true, validators: [Validators.required, Validators.email]}),
    phone: new FormControl('', {nonNullable: true, validators: [Validators.required]}),
    cep: new FormControl('', {nonNullable: true, validators: [Validators.required]}),
    street: new FormControl('', {nonNullable: true, validators: [Validators.required]}),
    number: new FormControl('', {nonNullable: true, validators: [Validators.required]}),
    complement: new FormControl('', {nonNullable: true}),
  });

  savedProfile: ProfileData | null = null;

  profileSaved = false;

  profileToast = signal('');
  profileToastType: ToastType = 'error';
  private toastTimeout: ReturnType<typeof setTimeout> | undefined;

  saveProfile(): void {
    if (this.profileForm.invalid) {
      this.profileForm.markAllAsTouched();
      this.showToast('Preencha os campos obrigatórios.', 'warning');
      return;
    }

    const formData = this.profileForm.getRawValue();

    const editData: EditUserData = {
      phone: formData.phone.replace(/\D/g, ''),
      email: formData.email,
      cep: formData.cep.replace(/\D/g, ''),
      road: formData.street,
      houseNumber: formData.number,
      complement: formData.complement,
    };

    this.userService.editUser(editData).subscribe({
      next: () => {
        this.savedProfile = formData;
        this.profileSaved = true;
        this.showToast('Perfil atualizado com sucesso.', 'success');
      },
      error: (error: HttpErrorResponse) => {
        let message = 'Não foi possível salvar. Verifique os dados.';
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
    this.profileToastType = type;
    this.profileToast.set(message);
    clearTimeout(this.toastTimeout);
    this.toastTimeout = setTimeout(() => this.profileToast.set(''), 5000);
  }

  dismissToast(): void {
    clearTimeout(this.toastTimeout);
    this.profileToast.set('');
  }
}
