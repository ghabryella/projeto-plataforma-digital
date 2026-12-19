import {HttpClient} from '@angular/common/http';
import {Injectable} from '@angular/core';
import {Observable} from 'rxjs';

export interface PetApi {
  id?: number;
  name: string;
  specie: string;
  gender: string;
  race: string;
  weight: number | null;
  dateOfBirth: string;
  observation: string | null;
  castrated: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class PetService {
  private readonly apiUrl = '/api';

  constructor(private http: HttpClient) {}

  getPets(): Observable<PetApi[]> {
    return this.http.get<PetApi[]>(`${this.apiUrl}/pets`);
  }

  createPet(pet: PetApi): Observable<PetApi> {
    return this.http.post<PetApi>(`${this.apiUrl}/pets`, pet);
  }

  updatePet(id: number, pet: PetApi): Observable<PetApi> {
    return this.http.put<PetApi>(`${this.apiUrl}/pets/` + id, pet);
  }

  deletePet(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/pets/` + id);
  }
}
