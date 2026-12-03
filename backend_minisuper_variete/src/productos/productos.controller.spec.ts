import { Test, TestingModule } from '@nestjs/testing';
import { ProductosController } from './productos.controller';
import { ProductosService } from './productos.service';
import { createServiceMock } from '../common/testing/mocks';

describe('ProductosController', () => {
  let controller: ProductosController;
   const serviceMock = createServiceMock();

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProductosController],
      providers: [{ provide: ProductosService, useValue: serviceMock }],
    }).compile();

    controller = module.get<ProductosController>(ProductosController);
  });

  it('debe estar definido', () => {
    expect(controller).toBeDefined();
  });
});
