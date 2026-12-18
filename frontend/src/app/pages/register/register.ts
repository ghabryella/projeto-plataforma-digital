import {Component} from '@angular/core';
import {RouterLink, RouterLinkActive} from '@angular/router';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {LoginService, RegisterData} from '../../services/login.service';

@Component(
  {
    selector: 'app-register',
    imports: [RouterLink, RouterLinkActive, ReactiveFormsModule],
    templateUrl: './register.html',
    styleUrl: './register.css',
  }
)

export class Register {
  showPassword = false;
  showConfirmPassword = false;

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

  constructor(private loginService: LoginService) {}

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  toggleConfirmPassword(): void {
    this.showConfirmPassword = !this.showConfirmPassword;
  }

  onSubmit(): void {
    if (this.registerForm.invalid) {
      return;
    }

    const formData = this.registerForm.getRawValue();
    const registerData: RegisterData = {
      cpf: formData.cpf,
      phone: formData.phone,
      name: formData.name,
      lastName: formData.lastName,
      email: formData.email,
      cep: formData.cep,
      road: formData.road,
      houseNumber: formData.houseNumber,
      complement: formData.complement,
      passwordHash: formData.password,
      cadunico: formData.cadunico,
    };

    this.loginService.register(registerData).subscribe();
  }
}
