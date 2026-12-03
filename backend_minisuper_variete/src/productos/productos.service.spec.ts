import { Test, TestingModule } from '@nestjs/testing';
import { ProductosService } from './productos.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Producto } from './entities/producto.entity';
import { createRepositoryMock } from '../common/testing/mocks';

describe('ProductosService', () => {
  let service: ProductosService;
 const repositoryMock = createRepositoryMock();

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ProductosService,{ provide: getRepositoryToken(Producto), useValue: repositoryMock }],
    }).compile();

    service = module.get<ProductosService>(ProductosService);
  });

  it('debe estar definido', () => {
    expect(service).toBeDefined();
  });
});
