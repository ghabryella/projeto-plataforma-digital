import {HttpClient} from '@angular/common/http';
import {Injectable} from '@angular/core';
import {Observable} from 'rxjs';

export interface UserData {
  id: number;
  cpf: string;
  phone: string;
  name: string;
  lastName: string;
  email: string;
  cep: string;
  road: string;
  houseNumber: string;
  complement: string;
  cadunico: string;
}

export interface EditUserData {
  phone: string;
  email: string;
  cep: string;
  road: string;
  houseNumber: string;
  complement: string;
  passwordHash?: string;
}

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private readonly apiUrl = '/api';

  constructor(private http: HttpClient) {}

  getUser(): Observable<UserData> {
    return this.http.get<UserData>(`${this.apiUrl}/user`);
  }

  recovery(cpf: string, password: string): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/user/recovery`, {cpf: cpf, password: password});
  }

  editUser(data: EditUserData): Observable<EditUserData> {
    return this.http.put<EditUserData>(`${this.apiUrl}/user/edit`, data);
  }
}
