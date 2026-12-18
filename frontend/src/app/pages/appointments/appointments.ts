import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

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
  pets: Pet[] = [
    {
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
      appointmentTime: '16:00',
      castrationDate: '2025-10-15',
      castrationLocation: 'Clínica PetVida | Av. das Flores, 123 - Centro',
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
      appointmentTime: '11:00',
      castrationDate: '2025-10-09',
      castrationLocation: 'Clínica PetVida | Av. das Flores, 123 - Centro',
    },
  ];

  selectedPet: Pet | null = null;

  selectPet(pet: Pet): void {
    this.selectedPet = pet;
    this.modalType = null;

    const date = pet.appointmentDate || pet.castrationDate;

    this.selectedDate = date;
    this.selectedTime = pet.appointmentTime;

    if (date) {
      const [year, month] = date.split('-').map(Number);
      this.currentMonth = new Date(year, month - 1, 1);
    } else {
      const today = new Date();
      this.currentMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    }
  }

  get scheduledPets(): Pet[] {
    return this.pets.filter((pet) => pet.status === 'Agendado' || pet.status === 'Castrado');
  }

  get unscheduledPets(): Pet[] {
    return this.pets.filter((pet) => pet.status === 'Aguardando agendamento');
  }

  currentMonth: Date = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
  selectedDate: string | null = null;
  selectedTime: string | null = null;

  modalType: 'confirm' | 'cancel' | null = null;

  get isReadOnly(): boolean {
    return this.selectedPet?.status === 'Agendado' || this.selectedPet?.status === 'Castrado';
  }

  availableTimes: string[] = [
    '08:00',
    '09:00',
    '10:00',
    '11:00',
    '13:00',
    '14:00',
    '15:00',
    '16:00',
    '17:00',
  ];

  weekDays: string[] = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

  get monthTitle(): string {
    const title = this.currentMonth.toLocaleDateString('pt-BR', {
      month: 'long',
      year: 'numeric',
    });

    return title.replace(' de ', ' ').replace(/^./, (letter) => letter.toUpperCase());
  }
  get calendarDays(): (Date | null)[] {
    const year = this.currentMonth.getFullYear();
    const month = this.currentMonth.getMonth();
    const firstDay = new Date(year, month, 1);
    const totalDays = new Date(year, month + 1, 0).getDate();
    const days: (Date | null)[] = [];

    for (let i = 0; i < firstDay.getDay(); i++) {
      days.push(null);
    }

    for (let day = 1; day <= totalDays; day++) {
      days.push(new Date(year, month, day));
    }

    return days;
  }

  previousMonth(): void {
    this.currentMonth = new Date(
      this.currentMonth.getFullYear(),
      this.currentMonth.getMonth() - 1,
      1,
    );
  }

  nextMonth(): void {
    this.currentMonth = new Date(
      this.currentMonth.getFullYear(),
      this.currentMonth.getMonth() + 1,
      1,
    );
  }

  isAvailableDate(date: Date): boolean {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return date >= today && date.getDay() >= 1 && date.getDay() <= 5;
  }

  selectCalendarDate(date: Date): void {
    if (!this.isAvailableDate(date)) {
      return;
    }

    this.selectedDate = this.formatDate(date);
    this.selectedTime = null;
  }

  selectTime(time: string): void {
    if (this.selectedDate) {
      this.selectedTime = time;
    }
  }

  formatDate(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
  }

  get selectedDateTitle(): string {
    if (!this.selectedDate) return '';

    const [year, month, day] = this.selectedDate.split('-').map(Number);
    const date = new Date(year, month - 1, day);

    const title = date.toLocaleDateString('pt-BR', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });

    return title.replace(/^./, (letter) => letter.toUpperCase());
  }

  openConfirmModal(): void {
    if (
      this.selectedPet?.status === 'Aguardando agendamento' &&
      this.selectedDate &&
      this.selectedTime
    ) {
      this.modalType = 'confirm';
    }
  }

  openCancelModal(): void {
    if (this.selectedPet?.status === 'Agendado') {
      this.modalType = 'cancel';
    }
  }

  closeModal(): void {
    this.modalType = null;
  }

  confirmAppointment(): void {
    if (!this.selectedPet || !this.selectedDate || !this.selectedTime) {
      return;
    }

    this.selectedPet.status = 'Agendado';
    this.selectedPet.appointmentDate = this.selectedDate;
    this.selectedPet.appointmentTime = this.selectedTime;

    this.modalType = null;
    this.showToast('Sucesso!');

    console.log('Toast exibido:', this.toastMessage);
  }

  cancelAppointment(): void {
    if (!this.selectedPet || this.selectedPet.status !== 'Agendado') {
      return;
    }

    this.selectedPet.status = 'Aguardando agendamento';
    this.selectedPet.appointmentDate = null;
    this.selectedPet.appointmentTime = null;
    this.selectedDate = null;
    this.selectedTime = null;

    this.modalType = null;
    this.showToast('Agendamento cancelado!');

  }

  constructor(private changeDetector: ChangeDetectorRef) {}

  toastMessage = '';

  private toastTimer?: ReturnType<typeof setTimeout>;

  closeToast(): void {
    clearTimeout(this.toastTimer);
    this.toastMessage = '';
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
  testClick(): void {
    console.log('Botão clicado');
    this.confirmAppointment();
  }
}
