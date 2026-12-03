import { Test, TestingModule } from '@nestjs/testing';
import { UsuariosService } from './usuarios.service';
import { createRepositoryMock } from '../common/testing/mocks';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Usuario } from './entities/usuario.entity';

describe('UsuariosService', () => {
  let service: UsuariosService;
  const respositoryMock = createRepositoryMock();

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UsuariosService, { provide: getRepositoryToken(Usuario), useValue: respositoryMock }],
    }).compile();

    service = module.get<UsuariosService>(UsuariosService);
  });

  it('sdebe estar definido', () => {
    expect(service).toBeDefined();
  });
});
