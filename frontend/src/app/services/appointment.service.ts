import {HttpClient} from '@angular/common/http';
import {Injectable} from '@angular/core';
import {Observable} from 'rxjs';

export interface AppointmentApi {
  id: number;
  pet: {
    id: number;
    name: string;
  };
  scheduledAt: string;
  status: string;
}

export interface FilledTime {
  scheduledAt: string;
}

@Injectable({
  providedIn: 'root'
})
export class AppointmentService {
  private readonly apiUrl = '/api';

  constructor(private http: HttpClient) {}

  getMyAppointments(): Observable<AppointmentApi[]> {
    return this.http.get<AppointmentApi[]>(`${this.apiUrl}/appointments/my`);
  }

  getFilledTimes(date: string): Observable<FilledTime[]> {
    return this.http.get<FilledTime[]>(`${this.apiUrl}/appointments?date=` + date);
  }

  createAppointment(petId: number, scheduledAt: string): Observable<AppointmentApi> {
    const body = {
      pet: {id: petId},
      scheduledAt: scheduledAt,
      status: 'Agendado',
    };
    return this.http.post<AppointmentApi>(`${this.apiUrl}/appointments`, body);
  }

  deleteAppointment(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/appointments/` + id);
  }
}
