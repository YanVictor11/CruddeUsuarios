import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing'; // Importa o módulo de teste HTTP

// Importa o serviço que queremos testar
import { UserService } from './user.service';

// Importa o modelo User do caminho correto
import { User } from './models/user.model';

describe('UserService', ( ) => {
  let service: UserService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      // Fornece os módulos necessários para o serviço funcionar em um ambiente de teste
      imports: [HttpClientTestingModule],
      // Declara o serviço a ser testado
      providers: [UserService]
    });
    // Injeta o serviço antes de cada teste
    service = TestBed.inject(UserService);
  });

  // Teste simples para verificar se o serviço foi criado com sucesso
  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  // Você pode adicionar mais testes aqui, por exemplo:
  // it('should fetch users via GET', () => { ... });
});
