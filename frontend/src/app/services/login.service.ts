import {HttpClient} from '@angular/common/http';
import {Injectable} from '@angular/core';
import {Observable} from 'rxjs';

export interface LoginData {
  cpf: string;
  password: string;
}

export interface LoginResponse {
  token: string;
}

export interface RegisterData {
  cpf: string;
  phone: string;
  name: string;
  lastName: string;
  email: string;
  cep: string;
  road: string;
  houseNumber: string;
  complement: string;
  passwordHash: string;
  cadunico: string;
}

@Injectable({
  providedIn: 'root'
})
export class LoginService {
  private readonly apiUrl = 'http://localhost:8080';

  constructor(private http: HttpClient) {}

  login(data: LoginData): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/login`, data);
  }

  register(data: RegisterData): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/register`, data);
  }
}
