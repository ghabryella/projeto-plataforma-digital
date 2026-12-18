import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import {RouterLink} from '@angular/router';
import {AuthService} from '../../services/auth.service';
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
  imports: [FormsModule, CommonModule, RouterLink, RouterLinkActive],
  selector: 'app-profile',
  styleUrl: './profile.css',
  templateUrl: './profile.html',
})
export class Profile {
  constructor(private authService: AuthService) {}

  logout(): void {
    this.authService.logout();
  }

  profile: ProfileData = this.createEmptyProfile();

  savedProfile: ProfileData | null = null;

  profileSaved = false;

  createEmptyProfile(): ProfileData {
    return {
      firstName: '',
      lastName: '',
      cpf: '',
      email: '',
      phone: '',
      cep: '',
      street: '',
      number: '',
      complement: '',
    };
  }

  saveProfile(): void {
    this.savedProfile = { ...this.profile };
    this.profileSaved = true;
  }
}
