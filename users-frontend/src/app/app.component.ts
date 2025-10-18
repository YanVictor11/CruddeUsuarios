
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { UserService } from './user.service';
import { User } from './models/user.model';


@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ]
})
export class AppComponent implements OnInit {
  // Atributos do componente
  title = 'Sistema CRUD de Usuários';
  users: User[] = [];
  newUser: User = { id: 0, name: '', email: '', age: 0, status: false };
  isEditing: boolean = false;
  isLoading: boolean = true;
  errorMessage: string = '';


  constructor(
    private userService: UserService,
    private toastr: ToastrService
  ) {}

  // Quando o componente é iniciado ele é chamado automaticamente
  ngOnInit(): void {
    this.loadUsers();
  }

  // Busca todos os usuários da API
  loadUsers(): void {
    this.isLoading = true;
    this.userService.getUsers().subscribe({
      next: (data) => {
        this.users = data as User[];
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Erro ao carregar usuários:', error);
        this.errorMessage = 'Erro ao carregar usuários da API.';
        this.toastr.error(this.errorMessage, 'Falha na Conexão');
        this.isLoading = false;
      }
    });
  }

  // Cria um novo usuário na API
  createUser(): void {
    this.userService.createUser(this.newUser).subscribe(() => {
      this.loadUsers();
      this.resetForm();
      this.toastr.success('Usuário criado com sucesso!', 'Sucesso!');
    });
  }

  // Atualiza um usuário existente
  updateUser(): void {
    if (this.newUser.id) {
      this.userService.updateUser(this.newUser.id, this.newUser).subscribe(() => {
        this.loadUsers();
        this.resetForm();
        this.toastr.info('Usuário atualizado com sucesso!', 'Atualizado!');
      });
    }
  }

  //  Exclui um usuário pelo ID
  deleteUser(id: number): void {
    this.userService.deleteUser(id).subscribe(() => {
      this.loadUsers();
      this.toastr.warning('Usuário excluído com sucesso.', 'Excluído!');
    });
  }
 // formulario fica em edição
  setEditingUser(user: User): void {
    this.newUser = { ...user };
    this.isEditing = true;
  }

  // Cancela a edição
  cancelEdit(): void {
    this.resetForm();
  }

  // Limpa o formulário
  resetForm(): void {
    this.newUser = { id: 0, name: '', email: '', age: 0, status: false };
    this.isEditing = false;
  }
}
