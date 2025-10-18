import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User } from './models/user.model'; // Importa o modelo User

@Injectable({
  providedIn: 'root'
})
export class UserService {
  // A URL base da sua API Node.js (que está na porta 3000)
  private apiUrl = 'http://localhost:3000/users';

  // Injeção de dependência do HttpClient
  constructor(private http: HttpClient) { }

  // 1. READ ALL (GET /users)
  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.apiUrl);
  }

  // 2. CREATE (POST /users)
  createUser(user: Omit<User, 'id'>): Observable<any> {
    return this.http.post(this.apiUrl, user);
  }

  // 3. UPDATE (PUT /users)
  updateUser(id: number, user: User): Observable<any> {
    return this.http.put(this.apiUrl, user);
  }

  // 4. DELETE (DELETE /users/:id)
  deleteUser(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}

export type { User };
