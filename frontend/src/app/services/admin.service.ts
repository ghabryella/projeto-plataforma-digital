import {HttpClient} from '@angular/common/http';
import {Injectable} from '@angular/core';
import {Observable} from 'rxjs';
import {PetApi} from './pet.service';
import {UserData} from './user.service';

export interface AdminPet extends PetApi {
  user: UserData;
}

export interface AdminAppointment {
  id: number;
  scheduledAt: string;
  status: string;
  pet: AdminPet;
}

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  private readonly apiUrl = '/api';

  constructor(private http: HttpClient) {}

  getAppointmentsOfDay(date: string): Observable<AdminAppointment[]> {
    return this.http.get<AdminAppointment[]>(`${this.apiUrl}/admin/appointments?date=` + date);
  }

  getAppointmentsOfMonth(year: number, month: number): Observable<AdminAppointment[]> {
    return this.http.get<AdminAppointment[]>(`${this.apiUrl}/admin/appointments/month?year=` + year + '&month=' + month);
  }

  deleteAppointment(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/admin/appointments/` + id);
  }

  getAllPets(): Observable<AdminPet[]> {
    return this.http.get<AdminPet[]>(`${this.apiUrl}/admin/pets`);
  }

  updatePet(id: number, pet: PetApi): Observable<AdminPet> {
    return this.http.put<AdminPet>(`${this.apiUrl}/admin/pets/` + id, pet);
  }
}
