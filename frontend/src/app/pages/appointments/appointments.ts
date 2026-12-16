
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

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
}

@Component({
  imports: [CommonModule],
  selector: 'app-appointments',
  styleUrl: './appointments.css',
  templateUrl: './appointments.html',
})
export class Appointments {
  pets: Pet[] = [];

  get scheduledPets(): Pet[] {
    return this.pets.filter(pet => pet.status === 'Agendado');
  }

  get unscheduledPets(): Pet[] {
    return this.pets.filter(
      pet => pet.status === 'Aguardando agendamento' || pet.status === 'Castrado'
    );
  }
}
