import {Component} from '@angular/core';
import {CommonModule} from '@angular/common';
import {RouterLink, RouterLinkActive} from '@angular/router';

type PetStatus = 'Aguardando agendamento' | 'Agendado' | 'Castrado';

interface Pet {
  id: number;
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
  castrationDate: string | null;
  castrationLocation: string | null;

}

@Component({
  imports: [CommonModule, RouterLink, RouterLinkActive],
  selector: 'app-appointments',
  styleUrl: './appointments.css',
  templateUrl: './appointments.html',
})
export class Appointments {
  pets: Pet[] = [{
    id: 1,
    name: 'Mel',
    specie: 'Cachorro',
    gender: 'Fêmea',
    race: 'Labrador',
    weight: 12,
    dateOfBirth: '2023-05-10',
    observation: '',
    castrated: false,
    status: 'Agendado',
    appointmentDate: '2026-12-20',
    appointmentTime: '09:00',
    castrationDate: null,
    castrationLocation: null,
  },
    {
      id: 2,
      name: 'Thor',
      specie: 'Cachorro',
      gender: 'Macho',
      race: 'Golden Retriever',
      weight: 20,
      dateOfBirth: '2022-03-15',
      observation: '',
      castrated: false,
      status: 'Aguardando agendamento',
      appointmentDate: null,
      appointmentTime: null,
      castrationDate: null,
      castrationLocation: null,
    },
    {
      id: 3,
      name: 'Bob',
      specie: 'Cachorro',
      gender: 'Macho',
      race: 'Poodle',
      weight: 8,
      dateOfBirth: '2021-06-20',
      observation: '',
      castrated: true,
      status: 'Castrado',
      appointmentDate: null,
      appointmentTime: null,
      castrationDate: '2025-10-15',
      castrationLocation: 'Clínica PetVida, Av. das Flores, 123 - Centro'
    },
    {
      id: 4,
      name: 'Luna',
      specie: 'Gato',
      gender: 'Fêmea',
      race: 'Siamês',
      weight: 4,
      dateOfBirth: '2021-08-12',
      observation: '',
      castrated: false,
      status: 'Agendado',
      appointmentDate: '2026-12-22',
      appointmentTime: '10:00',
      castrationDate: null,
      castrationLocation: null,
    },
    {
      id: 5,
      name: 'Mimi',
      specie: 'Gato',
      gender: 'Fêmea',
      race: 'Persa',
      weight: 3,
      dateOfBirth: '2024-01-18',
      observation: '',
      castrated: false,
      status: 'Aguardando agendamento',
      appointmentDate: null,
      appointmentTime: null,
      castrationDate: null,
      castrationLocation: null,
    },
    {
      id: 6,
      name: 'Simba',
      specie: 'Gato',
      gender: 'Macho',
      race: 'Angorá',
      weight: 5,
      dateOfBirth: '2022-11-05',
      observation: '',
      castrated: true,
      status: 'Castrado',
      appointmentDate: null,
      appointmentTime: null,
      castrationDate: '2025-10-15',
      castrationLocation: 'Clínica PetVida, Av. das Flores, 123 - Centro',
    }];

  selectedPet: Pet | null = null;

  selectPet(pet: Pet): void {
    this.selectedPet = pet;
  }

  get scheduledPets(): Pet[] {
    return this.pets.filter(
      pet => pet.status === 'Agendado' || pet.status === 'Castrado'
    );
  }

  get unscheduledPets(): Pet[] {
    return this.pets.filter(
      pet => pet.status === 'Aguardando agendamento'
    );
  }
}
