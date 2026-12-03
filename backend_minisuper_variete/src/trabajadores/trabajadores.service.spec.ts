import { Test, TestingModule } from '@nestjs/testing';
import { TrabajadoresService } from './trabajadores.service';
import { createRepositoryMock } from '../common/testing/mocks';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Trabajador } from './entities/trabajador.entity';

describe('TrabajadoresService', () => {
  let service: TrabajadoresService;
  const repositoryMock = createRepositoryMock();

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TrabajadoresService, { provide: getRepositoryToken(Trabajador), useValue: repositoryMock }],
    }).compile();

    service = module.get<TrabajadoresService>(TrabajadoresService);
  });

  it('debe estar definido', () => {
    expect(service).toBeDefined();
  });
});
