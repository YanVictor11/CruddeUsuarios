
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService } from '../user.service';
import { User } from '../models/user.model';

@Component({
  selector: 'app-user-list',
  templateUrl: '../app.component.html',
  styleUrls: ['../app.component.css'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ]
})

// Classe principal do componente
export class UserListComponent implements OnInit {

  //  Atributos da classe
  title = 'Sistema CRUD de Usuários';
  users: User[] = [];
  newUser: User = {
    id: 0,
    name: '',
    email: '',
    age: 0,
    status: false
  };
  isEditing: boolean = false;
  isLoading: boolean = true;
  errorMessage: string = '';

  // Construtor que faz a requisição
  constructor(private userService: UserService) {}

  // Método executado automaticamente quando o componente é inicializado
  ngOnInit(): void {
    this.loadUsers(); // Chama a função que busca os usuários na API
  }

  // carregar todos os usuários da API
  loadUsers(): void {
    this.isLoading = true;
    this.userService.getUsers().subscribe({
      next: (data) => {
        this.users = data as User[];
        this.isLoading = false;
      },
      error: (error) => {  // Caso ocorra erro
        console.error('Erro ao carregar usuários:', error);
        this.errorMessage = 'Erro ao carregar usuários da API.';
        this.isLoading = false;
      }
    });
  }

  // Cria um novo usuário
  createUser(): void {
    this.userService.createUser(this.newUser).subscribe(() => {
      this.loadUsers();
      this.resetForm();
    });
  }

  // Atualiza um usuário existente
  updateUser(): void {

    if (this.newUser.id) {
      this.userService.updateUser(this.newUser.id, this.newUser).subscribe(() => {
        this.loadUsers();
        this.resetForm();
      });
    }
  }

  // Exclui um usuário com base no ID
  deleteUser(id: number): void {
    this.userService.deleteUser(id).subscribe(() => {
      this.loadUsers();
    });
  }

  // Aqui o formulario fica em forma de edição
  setEditingUser(user: User): void {
    this.newUser = { ...user };
    this.isEditing = true;
  }

  // Cancela a edição
  cancelEdit(): void {
    this.resetForm();
  }

  // Reseta o formulário
  resetForm(): void {
    this.newUser = { id: 0, name: '', email: '', age: 0, status: false };
    this.isEditing = false;
  }
}
