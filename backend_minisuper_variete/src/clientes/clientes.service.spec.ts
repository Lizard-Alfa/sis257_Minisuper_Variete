import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { createRepositoryMock } from '../common/testing/mocks';
import { ClientesService } from './clientes.service';
import { Cliente } from './entities/cliente.entity';

describe('ClientesService', () => {
  let service: ClientesService;
 const repositoryMock = createRepositoryMock();

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ClientesService,{ provide: getRepositoryToken(Cliente), useValue: repositoryMock }],
    }).compile();

    service = module.get<ClientesService>(ClientesService);
  });

  it('debe estar definido', () => {
    expect(service).toBeDefined();
  });
});
