import { Component, ChangeDetectorRef, OnInit, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { PetApi, PetService } from '../../services/pet.service';
import { AppointmentService } from '../../services/appointment.service';
import { AuthService } from '../../services/auth.service';
import { AdminService } from '../../services/admin.service';
import { UserData } from '../../services/user.service';
import { Observable } from 'rxjs';
import { Toast } from '../../shared/toast/toast';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { RouterLinkActive } from '@angular/router';

type PetStatus = 'Aguardando agendamento' | 'Agendado' | 'Castrado';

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
  status: PetStatus;
  appointmentDate: string | null;
  appointmentTime: string | null;
  owner?: UserData | null;
}

@Component({
  imports: [CommonModule, FormsModule, RouterLink, RouterLinkActive, Toast],
  selector: 'app-pets',
  styleUrl: './pets.css',
  templateUrl: './pets.html',
})
export class Pets implements OnInit {
  constructor(private changeDetector: ChangeDetectorRef, private petService: PetService, private appointmentService: AppointmentService, private authService: AuthService, private adminService: AdminService, private route: ActivatedRoute) {}

  isAdmin = false;
  search = '';

  get filteredPets(): Pet[] {
    if (!this.isAdmin || this.search.trim() == '') {
      return this.pets;
    }

    const text = this.search.trim().toLowerCase();
    const numbers = this.search.replace(/\D/g, '');
    const list: Pet[] = [];

    for (let i = 0; i < this.pets.length; i++) {
      const pet = this.pets[i];

      if (pet.name.toLowerCase().indexOf(text) != -1) {
        list.push(pet);
      } else if (pet.owner && pet.owner.email && pet.owner.email.toLowerCase().indexOf(text) != -1) {
        list.push(pet);
      } else if (numbers != '' && pet.owner && pet.owner.cpf && pet.owner.cpf.indexOf(numbers) != -1) {
        list.push(pet);
      } else if (numbers != '' && pet.owner && pet.owner.phone && pet.owner.phone.indexOf(numbers) != -1) {
        list.push(pet);
      }
    }

    return list;
  }

  ngOnInit(): void {
    this.isAdmin = this.authService.isAdmin();
    this.loadPets();
  }

  loadPets(): void {
    let request: Observable<PetApi[]> = this.petService.getPets();
    if (this.isAdmin) {
      request = this.adminService.getAllPets();
    }

    request.subscribe({
      next: (petsApi) => {
        const list: Pet[] = [];

        for (let i = 0; i < petsApi.length; i++) {
          const petApi = petsApi[i];

          let date = '';
          if (petApi.dateOfBirth) {
            const parts = petApi.dateOfBirth.split('-');
            date = parts[2] + '/' + parts[1] + '/' + parts[0];
          }

          let observation = '';
          if (petApi.observation != null) {
            observation = petApi.observation;
          }

          const pet: Pet = {
            id: petApi.id,
            name: petApi.name,
            specie: petApi.specie,
            gender: petApi.gender,
            race: petApi.race,
            weight: petApi.weight,
            dateOfBirth: date,
            observation: observation,
            castrated: petApi.castrated == true,
            status: 'Aguardando agendamento',
            appointmentDate: null,
            appointmentTime: null,
            owner: null,
          };

          const anyPet: any = petApi;
          if (anyPet.user) {
            pet.owner = anyPet.user;
          }

          this.updatePetStatus(pet);
          list.push(pet);
        }

        this.pets = list;

        if (this.pets.length > 0) {
          this.selectPet(this.pets[0]);
        }

        const petId = this.route.snapshot.queryParamMap.get('petId');
        if (petId != null) {
          for (let i = 0; i < this.pets.length; i++) {
            if (this.pets[i].id == Number(petId)) {
              this.selectPet(this.pets[i]);
            }
          }
        }

        this.changeDetector.detectChanges();
        if (!this.isAdmin) {
          this.loadAppointments();
        }
      },
      error: (error) => {
        console.log('erro ao buscar pets', error);
      },
    });
  }

  loadAppointments(): void {
    this.appointmentService.getMyAppointments().subscribe({
      next: (appointments) => {
        for (let i = 0; i < this.pets.length; i++) {
          const pet = this.pets[i];

          for (let j = 0; j < appointments.length; j++) {
            const appointment = appointments[j];

            if (appointment != null && appointment.pet.id == pet.id && appointment.status != 'Cancelado') {
              pet.appointmentDate = appointment.scheduledAt.split('T')[0];
              pet.appointmentTime = appointment.scheduledAt.split('T')[1].substring(0, 5);
            }
          }

          this.updatePetStatus(pet);
        }

        if (this.selectedPet) {
          this.selectPet(this.selectedPet);
        }

        this.changeDetector.detectChanges();
      },
      error: (error) => {
        console.log('erro ao buscar agendamentos', error);
      },
    });
  }

  pets: Pet[] = [];

  selectedPet: Pet | null = null;

  petForm: Pet = this.createEmptyPet();

  showDeleteModal = false;
  toastMessage = '';

  private toastTimer?: ReturnType<typeof setTimeout>;

  errorToast = signal('');
  private errorTimer?: ReturnType<typeof setTimeout>;

  createEmptyPet(): Pet {
    return {
      name: '',
      specie: '',
      gender: '',
      race: '',
      weight: null,
      dateOfBirth: '',
      observation: '',
      castrated: false,
      status: 'Aguardando agendamento',
      appointmentDate: null,
      appointmentTime: null,
    };
  }

  addPet(form: HTMLFormElement): void {
    if (this.pets.length === 0 && !form.checkValidity()) {
      form.reportValidity();
      return;
    }

    this.selectedPet = null;
    this.petForm = this.createEmptyPet();
  }

  validateDate(event: Event): void {
    const input = event.target as HTMLInputElement;
    const date = this.petForm.dateOfBirth.split('/');

    if (date.length !== 3 || date[0].length !== 2 || date[1].length !== 2 || date[2].length !== 4) {
      input.setCustomValidity('Informe uma data válida.');
      return;
    }

    const day = Number(date[0]);
    const month = Number(date[1]);
    const year = Number(date[2]);

    const birthDate = new Date(year, month - 1, day);
    const today = new Date();

    today.setHours(23, 59, 59, 999);

    const isValid =
      birthDate.getDate() === day &&
      birthDate.getMonth() === month - 1 &&
      birthDate.getFullYear() === year &&
      birthDate <= today;

    input.setCustomValidity(isValid ? '' : 'Informe uma data válida.');
  }

  isValidDateOfBirth(): boolean {
    const date = this.petForm.dateOfBirth.split('/');

    if (date.length !== 3 || date[0].length !== 2 || date[1].length !== 2 || date[2].length !== 4) {
      return false;
    }

    const day = Number(date[0]);
    const month = Number(date[1]);
    const year = Number(date[2]);

    const birthDate = new Date(year, month - 1, day);
    const today = new Date();

    return (
      birthDate.getDate() === day &&
      birthDate.getMonth() === month - 1 &&
      birthDate.getFullYear() === year &&
      birthDate <= today
    );
  }

  closeToast(): void {
    clearTimeout(this.toastTimer);
    this.toastMessage = '';
  }

  selectPet(pet: Pet): void {
    this.selectedPet = pet;
    this.petForm = { ...pet };
  }

  updateDateOfBirth(value: string): void {
    const numbers = value.replace(/\D/g, '').slice(0, 8);

    if (numbers.length > 4) {
      this.petForm.dateOfBirth =
        numbers.slice(0, 2) + '/' + numbers.slice(2, 4) + '/' + numbers.slice(4);
    } else if (numbers.length > 2) {
      this.petForm.dateOfBirth = numbers.slice(0, 2) + '/' + numbers.slice(2);
    } else {
      this.petForm.dateOfBirth = numbers;
    }
  }

  calculateAge(): string {
    return this.calculatePetAge(this.petForm.dateOfBirth);
  }

  calculatePetAge(dateOfBirth: string): string {
    const date = dateOfBirth.split('/');

    if (date.length !== 3 || date[0].length !== 2 || date[1].length !== 2 || date[2].length !== 4) {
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

    const age: string[] = [];

    if (years > 0) {
      age.push(years + (years === 1 ? ' ano' : ' anos'));
    }

    if (months > 0) {
      age.push(months + (months === 1 ? ' mês' : ' meses'));
    }

    return age.length > 0 ? age.join(' e ') : 'Menos de 1 mês';
  }

  updatePetStatus(pet: Pet): void {
    if (pet.castrated) {
      pet.status = 'Castrado';
    } else if (pet.appointmentDate && pet.appointmentTime) {
      pet.status = 'Agendado';
    } else {
      pet.status = 'Aguardando agendamento';
    }
  }

  savePet(): void {
    const savedPet = { ...this.petForm };

    if (
      !savedPet.dateOfBirth ||
      !this.isValidDateOfBirth() ||
      !this.calculateAge() ||
      !savedPet.name.trim() ||
      !savedPet.specie ||
      !savedPet.gender
    ) {
      return;
    }

    if (savedPet.weight != null && savedPet.weight <= 0) {
      this.errorToast.set('Peso deve ser maior que zero.');
      clearTimeout(this.errorTimer);
      this.errorTimer = setTimeout(() => this.errorToast.set(''), 5000);
      return;
    }

    this.updatePetStatus(savedPet);

    const parts = savedPet.dateOfBirth.split('/');
    const dateApi = parts[2] + '-' + parts[1] + '-' + parts[0];

    const petApi: PetApi = {
      name: savedPet.name,
      specie: savedPet.specie,
      gender: savedPet.gender,
      race: savedPet.race,
      weight: savedPet.weight,
      dateOfBirth: dateApi,
      observation: savedPet.observation,
      castrated: savedPet.castrated,
    };

    if (this.selectedPet && this.selectedPet.id) {
      const oldPet = this.selectedPet;

      let request: Observable<PetApi> = this.petService.updatePet(this.selectedPet.id, petApi);
      if (this.isAdmin) {
        request = this.adminService.updatePet(this.selectedPet.id, petApi);
      }

      request.subscribe({
        next: () => {
          const index = this.pets.indexOf(oldPet);

          if (index !== -1) {
            this.pets[index] = savedPet;
          }

          this.selectedPet = savedPet;
          this.showToast('Sucesso!');
        },
        error: (error: HttpErrorResponse) => {
          this.showError(error);
        },
      });
    } else {
      this.petService.createPet(petApi).subscribe({
        next: (response) => {
          savedPet.id = response.id;
          this.pets.push(savedPet);
          this.selectedPet = savedPet;
          this.showToast('Sucesso!');
        },
        error: (error: HttpErrorResponse) => {
          this.showError(error);
        },
      });
    }
  }

  showError(error: HttpErrorResponse): void {
    let message = 'Não foi possível salvar o pet.';
    if (error.error && error.error.message) {
      message = error.error.message;
    }
    if (error.status == 0 || error.status >= 500) {
      message = 'Erro no servidor. Tente novamente mais tarde.';
    }
    this.errorToast.set(message);

    clearTimeout(this.errorTimer);
    this.errorTimer = setTimeout(() => this.errorToast.set(''), 5000);
  }

  closeErrorToast(): void {
    clearTimeout(this.errorTimer);
    this.errorToast.set('');
  }

  showToast(message: string): void {
    clearTimeout(this.toastTimer);

    this.toastMessage = message;
    this.changeDetector.detectChanges();

    this.toastTimer = setTimeout(() => {
      this.toastMessage = '';
      this.changeDetector.detectChanges();
    }, 3000);
  }

  openDeleteModal(): void {
    this.showDeleteModal = true;
  }

  closeDeleteModal(): void {
    this.showDeleteModal = false;
  }

  confirmDeletePet(): void {
    if (!this.selectedPet) {
      return;
    }

    if (!this.selectedPet.id) {
      this.deletePet();
      this.showDeleteModal = false;
      this.showToast('Pet excluído!');
      return;
    }

    this.petService.deletePet(this.selectedPet.id).subscribe({
      next: () => {
        this.deletePet();
        this.showDeleteModal = false;
        this.showToast('Pet excluído!');
      },
      error: (error: HttpErrorResponse) => {
        this.showDeleteModal = false;
        this.showError(error);
        this.changeDetector.detectChanges();
      },
    });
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
