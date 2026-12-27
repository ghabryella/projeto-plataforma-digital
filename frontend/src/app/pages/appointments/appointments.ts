import { Component, ChangeDetectorRef, OnInit, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { Toast } from '../../shared/toast/toast';
import { PetService } from '../../services/pet.service';
import { AppointmentService } from '../../services/appointment.service';
import { AuthService } from '../../services/auth.service';
import { AdminAppointment, AdminService } from '../../services/admin.service';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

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
  appointmentId: number | null;
}

@Component({
  imports: [CommonModule, RouterLink, RouterLinkActive, Toast],
  selector: 'app-appointments',
  styleUrl: './appointments.css',
  templateUrl: './appointments.html',
})
export class Appointments implements OnInit {
  pets: Pet[] = [];

  selectedPet: Pet | null = null;

  selectPet(pet: Pet): void {
    this.selectedPet = pet;
    this.modalType = null;
    this.filledTimes = [];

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

    if (this.isAdmin) {
      this.loadAdminMonth();
    }
  }

  nextMonth(): void {
    this.currentMonth = new Date(
      this.currentMonth.getFullYear(),
      this.currentMonth.getMonth() + 1,
      1,
    );

    if (this.isAdmin) {
      this.loadAdminMonth();
    }
  }

  isAvailableDate(date: Date): boolean {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return date >= today && date.getDay() >= 1 && date.getDay() <= 5;
  }

  selectCalendarDate(date: Date): void {
    if (this.isAdmin) {
      this.selectedDate = this.formatDate(date);
      this.loadAdminDay();
      return;
    }

    if (!this.isAvailableDate(date)) {
      return;
    }

    this.selectedDate = this.formatDate(date);
    this.selectedTime = null;
    this.loadFilledTimes(this.selectedDate);
  }

  filledTimes: string[] = [];

  loadFilledTimes(date: string): void {
    this.filledTimes = [];

    this.appointmentService.getFilledTimes(date).subscribe({
      next: (list) => {
        const times: string[] = [];

        for (let i = 0; i < list.length; i++) {
          const time = list[i].scheduledAt.split('T')[1].substring(0, 5);
          times.push(time);
        }

        this.filledTimes = times;
        this.changeDetector.detectChanges();
      },
      error: (error) => {
        console.log('erro ao buscar horarios ocupados', error);
      },
    });
  }

  isFilled(time: string): boolean {
    if (this.filledTimes.indexOf(time) != -1) {
      return true;
    }
    return false;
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

    const pet = this.selectedPet;
    const date = this.selectedDate;
    const time = this.selectedTime;
    const scheduledAt = date + 'T' + time + ':00';

    this.appointmentService.createAppointment(pet.id, scheduledAt).subscribe({
      next: (response) => {
        pet.status = 'Agendado';
        pet.appointmentId = response.id;
        pet.appointmentDate = date;
        pet.appointmentTime = time;

        this.modalType = null;
        this.showToast('Sucesso!');

        console.log('Toast exibido:', this.toastMessage);
      },
      error: (error: HttpErrorResponse) => {
        this.modalType = null;
        this.showError(error, 'Não foi possível agendar.');
        this.changeDetector.detectChanges();
      },
    });
  }

  errorToast = signal('');
  private errorTimer?: ReturnType<typeof setTimeout>;

  showError(error: HttpErrorResponse, defaultMessage: string): void {
    let message = defaultMessage;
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

  cancelAppointment(): void {
    if (this.isAdmin) {
      this.cancelAdminAppointment();
      return;
    }

    if (!this.selectedPet || this.selectedPet.status !== 'Agendado') {
      return;
    }

    if (this.selectedPet.appointmentId == null) {
      this.modalType = null;
      return;
    }

    const pet = this.selectedPet;

    this.appointmentService.deleteAppointment(pet.appointmentId!).subscribe({
      next: () => {
        pet.status = 'Aguardando agendamento';
        pet.appointmentId = null;
        pet.appointmentDate = null;
        pet.appointmentTime = null;
        this.selectedDate = null;
        this.selectedTime = null;

        this.modalType = null;
        this.showToast('Agendamento cancelado!');
      },
      error: (error: HttpErrorResponse) => {
        this.modalType = null;
        this.showError(error, 'Não foi possível cancelar o agendamento.');
        this.changeDetector.detectChanges();
      },
    });
  }

  constructor(private changeDetector: ChangeDetectorRef, private petService: PetService, private appointmentService: AppointmentService, private authService: AuthService, private adminService: AdminService, private router: Router) {}

  isAdmin = false;
  adminAppointments: AdminAppointment[] = [];
  selectedAdminAppointment: AdminAppointment | null = null;

  ngOnInit(): void {
    this.isAdmin = this.authService.isAdmin();

    if (this.isAdmin) {
      this.selectedDate = this.formatDate(new Date());
      this.loadAdminDay();
      this.loadAdminMonth();
    } else {
      this.loadData();
    }
  }

  daysWithAppointment: string[] = [];

  loadAdminMonth(): void {
    const year = this.currentMonth.getFullYear();
    const month = this.currentMonth.getMonth() + 1;

    this.adminService.getAppointmentsOfMonth(year, month).subscribe({
      next: (list) => {
        const days: string[] = [];

        for (let i = 0; i < list.length; i++) {
          const day = list[i].scheduledAt.split('T')[0];
          if (days.indexOf(day) == -1) {
            days.push(day);
          }
        }

        this.daysWithAppointment = days;
        this.changeDetector.detectChanges();
      },
      error: (error: HttpErrorResponse) => {
        this.showError(error, 'Não foi possível carregar os dias com agendamento.');
      },
    });
  }

  hasAppointment(date: Date): boolean {
    if (this.daysWithAppointment.indexOf(this.formatDate(date)) != -1) {
      return true;
    }
    return false;
  }

  loadAdminDay(): void {
    if (this.selectedDate == null) {
      return;
    }

    this.adminService.getAppointmentsOfDay(this.selectedDate).subscribe({
      next: (list) => {
        list.sort((a, b) => {
          if (a.scheduledAt < b.scheduledAt) {
            return -1;
          }
          return 1;
        });

        this.adminAppointments = list;
        this.changeDetector.detectChanges();
      },
      error: (error: HttpErrorResponse) => {
        this.showError(error, 'Não foi possível carregar os agendamentos do dia.');
      },
    });
  }

  getTime(scheduledAt: string): string {
    return scheduledAt.split('T')[1].substring(0, 5);
  }

  goToPet(appointment: AdminAppointment): void {
    this.router.navigate(['/pets'], { queryParams: { petId: appointment.pet.id } });
  }

  openAdminCancel(appointment: AdminAppointment): void {
    this.selectedAdminAppointment = appointment;
    this.modalType = 'cancel';
  }

  cancelAdminAppointment(): void {
    if (this.selectedAdminAppointment == null) {
      this.modalType = null;
      return;
    }

    this.adminService.deleteAppointment(this.selectedAdminAppointment.id).subscribe({
      next: () => {
        this.selectedAdminAppointment = null;
        this.modalType = null;
        this.showToast('Agendamento cancelado!');
        this.loadAdminDay();
        this.loadAdminMonth();
      },
      error: (error: HttpErrorResponse) => {
        this.modalType = null;
        this.showError(error, 'Não foi possível cancelar o agendamento.');
        this.changeDetector.detectChanges();
      },
    });
  }

  loadData(): void {
    this.petService.getPets().subscribe({
      next: (petsApi) => {
        this.appointmentService.getMyAppointments().subscribe({
          next: (appointments) => {
            const list: Pet[] = [];

            for (let i = 0; i < petsApi.length; i++) {
              const petApi = petsApi[i];

              let appointment = null;
              for (let j = 0; j < appointments.length; j++) {
                if (appointments[j] != null && appointments[j].pet.id == petApi.id) {
                  appointment = appointments[j];
                }
              }

              const pet: Pet = {
                id: petApi.id!,
                name: petApi.name,
                specie: petApi.specie,
                gender: petApi.gender,
                race: petApi.race,
                weight: petApi.weight,
                dateOfBirth: petApi.dateOfBirth,
                observation: petApi.observation || '',
                castrated: petApi.castrated == true,
                status: 'Aguardando agendamento',
                appointmentDate: null,
                appointmentTime: null,
                castrationDate: null,
                castrationLocation: null,
                appointmentId: null,
              };

              if (pet.castrated) {
                pet.status = 'Castrado';

                if (appointment != null) {
                  pet.castrationDate = appointment.scheduledAt.split('T')[0];
                  pet.appointmentTime = appointment.scheduledAt.split('T')[1].substring(0, 5);
                  pet.castrationLocation = 'Clínica PetVida | Av. das Flores, 123 - Centro';
                }
              } else if (appointment != null && appointment.status != 'Cancelado') {
                pet.status = 'Agendado';
                pet.appointmentId = appointment.id;
                pet.appointmentDate = appointment.scheduledAt.split('T')[0];
                pet.appointmentTime = appointment.scheduledAt.split('T')[1].substring(0, 5);
              }

              list.push(pet);
            }

            this.pets = list;
            this.changeDetector.detectChanges();
          },
          error: (error) => {
            console.log('erro ao buscar agendamentos', error);
          },
        });
      },
      error: (error) => {
        console.log('erro ao buscar pets', error);
      },
    });
  }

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
