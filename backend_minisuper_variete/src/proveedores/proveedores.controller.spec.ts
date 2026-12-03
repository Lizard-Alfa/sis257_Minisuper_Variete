import { Test, TestingModule } from '@nestjs/testing';
import { ProveedoresController } from './proveedores.controller';
import { ProveedoresService } from './proveedores.service';
import { createServiceMock } from '../common/testing/mocks';

describe('ProveedoresController', () => {
  let controller: ProveedoresController;
   const serviceMock = createServiceMock();

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProveedoresController],
      providers: [{ provide: ProveedoresService, useValue: serviceMock }],
    }).compile();

    controller = module.get<ProveedoresController>(ProveedoresController);
  });

  it('debe estar definido', () => {
    expect(controller).toBeDefined();
  });
});
