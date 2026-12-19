import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import {RouterLink} from '@angular/router';
import {AuthService} from '../../services/auth.service';
import {UserService} from '../../services/user.service';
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
  imports: [ReactiveFormsModule, CommonModule, RouterLink, RouterLinkActive],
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
    firstName: new FormControl('', {nonNullable: true, validators: [Validators.required]}),
    lastName: new FormControl('', {nonNullable: true, validators: [Validators.required]}),
    cpf: new FormControl('', {nonNullable: true, validators: [Validators.required]}),
    email: new FormControl('', {nonNullable: true, validators: [Validators.required, Validators.email]}),
    phone: new FormControl('', {nonNullable: true, validators: [Validators.required]}),
    cep: new FormControl('', {nonNullable: true, validators: [Validators.required]}),
    street: new FormControl('', {nonNullable: true, validators: [Validators.required]}),
    number: new FormControl('', {nonNullable: true, validators: [Validators.required]}),
    complement: new FormControl('', {nonNullable: true}),
  });

  savedProfile: ProfileData | null = null;

  profileSaved = false;

  saveProfile(): void {
    if (this.profileForm.invalid) {
      this.profileForm.markAllAsTouched();
      return;
    }

    this.savedProfile = this.profileForm.getRawValue();
    this.profileSaved = true;
  }
}
