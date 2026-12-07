import {Component} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormsModule} from '@angular/forms';
import {RouterLink} from '@angular/router';
import {RouterLinkActive} from '@angular/router';

interface Pet {
  id?: number;
  name: string;
  specie: string;
  gender: string;
  race: string;
  weight: number | null;
  dateOfBirth: string;
  observation: string;
  castrated: boolean;
}

@Component({
  imports: [CommonModule, FormsModule, RouterLink, RouterLinkActive],
  selector: 'app-pets',
  styleUrl: './pets.css',
  templateUrl: './pets.html',
})
export class Pets {
  pets: Pet[] = [];

  selectedPet: Pet | null = null;

  petForm: Pet = this.createEmptyPet();

  createEmptyPet(): Pet {
    return {
      name: '',
      specie: '',
      gender: '',
      race: '',
      weight: null,
      dateOfBirth: '',
      observation: '',
      castrated: false
    };
  }

  addPet(): void {
    this.selectedPet = null;
    this.petForm = this.createEmptyPet();
  }

  selectPet(pet: Pet): void {
    this.selectedPet = pet;
    this.petForm = { ...pet };
  }

  updateDateOfBirth(value: string): void {
    const numbers = value.replace(/\D/g, '').slice(0, 8);

    if (numbers.length > 4) {
      this.petForm.dateOfBirth =
        numbers.slice(0, 2) + '/' +
        numbers.slice(2, 4) + '/' +
        numbers.slice(4);
    } else if (numbers.length > 2) {
      this.petForm.dateOfBirth =
        numbers.slice(0, 2) + '/' +
        numbers.slice(2);
    } else {
      this.petForm.dateOfBirth = numbers;
    }
  }

  calculateAge(): string {
    const date = this.petForm.dateOfBirth.split('/');

    if (
      date.length !== 3 ||
      date[0].length !== 2 ||
      date[1].length !== 2 ||
      date[2].length !== 4
    ) {
      return '';
    }

    const day = Number(date[0]);
    const month = Number(date[1]);
    const year = Number(date[2]);

    const birthDate = new Date(year, month - 1, day);

    if (
      birthDate.getDate() !== day ||
      birthDate.getMonth() !== month - 1 ||
      birthDate.getFullYear() !== year
    ) {
      return '';
    }

    const today = new Date();

    if (birthDate > today) {
      return '';
    }

    let years = today.getFullYear() - year;
    let months = today.getMonth() - (month - 1);

    if (today.getDate() < day) {
      months--;
    }

    if (months < 0) {
      years--;
      months += 12;
    }

    const age = [];

    if (years > 0) {
      age.push(years + (years === 1 ? ' ano' : ' anos'));
    }

    if (months > 0) {
      age.push(months + (months === 1 ? ' mês' : ' meses'));
    }

    return age.length > 0 ? age.join(' e ') : 'Menos de 1 mês';
  }

  savePet(): void {
    const savedPet = { ...this.petForm };

    if (
      !savedPet.dateOfBirth ||
      !this.calculateAge() ||
      !savedPet.name.trim() ||
      !savedPet.specie ||
      !savedPet.gender
    ) {
      return;
    }

    if (this.selectedPet) {
      const index = this.pets.indexOf(this.selectedPet);

      if (index !== -1) {
        this.pets[index] = savedPet;
      }

      this.selectedPet = savedPet;
    } else {
      this.pets.push(savedPet);
      this.selectedPet = savedPet;
    }
  }

  deletePet(): void {
    if (!this.selectedPet) {
      return;
    }

    const index = this.pets.indexOf(this.selectedPet);

    if (index !== -1) {
      this.pets.splice(index, 1);
    }

    if (this.pets.length > 0) {
      this.selectPet(this.pets[0]);
    } else {
      this.selectedPet = null;
      this.petForm = this.createEmptyPet();
    }
  }
}
