import { Test, TestingModule } from '@nestjs/testing';
import { PromocionesService } from './promociones.service';
import { createDataSourceMock, createRepositoryMock } from '../common/testing/mocks';
import { getDataSourceToken, getRepositoryToken } from '@nestjs/typeorm';
import { Promocion } from './entities/promocion.entity';


describe('PromocionesService', () => {
  let service: PromocionesService;
  const repositoryMock = createRepositoryMock();
  const dataSourceMock = createDataSourceMock();

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PromocionesService, { provide: getRepositoryToken(Promocion), useValue: repositoryMock }, { provide: getDataSourceToken(), useValue: dataSourceMock }],
    }).compile();

    service = module.get<PromocionesService>(PromocionesService);
  });

  it('debe estar definido', () => {
    expect(service).toBeDefined();
  });
});
