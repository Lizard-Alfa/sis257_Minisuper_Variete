import { Test, TestingModule } from '@nestjs/testing';
import { VentasService } from './ventas.service';
import { createDataSourceMock, createRepositoryMock } from '../common/testing/mocks';
import { getDataSourceToken, getRepositoryToken } from '@nestjs/typeorm';
import { Venta } from './entities/venta.entity';

describe('VentasService', () => {
  let service: VentasService;
  const repositoryMock = createRepositoryMock();
  const dataSourceMock = createDataSourceMock();

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [VentasService,{ provide: getRepositoryToken(Venta), useValue: { repository: repositoryMock } }, { provide: getDataSourceToken(), useValue: dataSourceMock }],
    }).compile();

    service = module.get<VentasService>(VentasService);
  });

  it('debe estar definido', () => {
    expect(service).toBeDefined();
  });
});
