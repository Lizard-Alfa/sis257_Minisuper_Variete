import { Test, TestingModule } from '@nestjs/testing';
import { ProveedoresService } from './proveedores.service';
import { createRepositoryMock } from '../common/testing/mocks';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Proveedor } from './entities/proveedor.entity';

describe('ProveedoresService', () => {
  let service: ProveedoresService;
  const respositoryMock = createRepositoryMock();

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ProveedoresService, { provide: getRepositoryToken(Proveedor), useValue: respositoryMock }],
    }).compile();

    service = module.get<ProveedoresService>(ProveedoresService);
  });

  it('debe estar definido', () => {
    expect(service).toBeDefined();
  });
});
