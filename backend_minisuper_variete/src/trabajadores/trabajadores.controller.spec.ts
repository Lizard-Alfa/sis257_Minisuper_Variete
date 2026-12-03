import { Test, TestingModule } from '@nestjs/testing';
import { TrabajadoresController } from './trabajadores.controller';
import { TrabajadoresService } from './trabajadores.service';
import { createServiceMock } from '../common/testing/mocks';

describe('TrabajadoresController', () => {
  let controller: TrabajadoresController;
  const serviceMock = createServiceMock();

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TrabajadoresController],
      providers: [TrabajadoresService, { provide: TrabajadoresService, useValue: serviceMock }],
    }).compile();

    controller = module.get<TrabajadoresController>(TrabajadoresController);
  });

  it('debe estar definido', () => {
    expect(controller).toBeDefined();
  });
});
