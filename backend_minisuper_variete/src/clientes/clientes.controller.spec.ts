import { Test, TestingModule } from '@nestjs/testing';
import { createServiceMock } from '../common/testing/mocks';
import { ClientesController } from './clientes.controller';
import { ClientesService } from './clientes.service';

describe('ClientesController', () => {
  let controller: ClientesController;
   const serviceMock = createServiceMock();

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ClientesController],
      providers: [{ provide: ClientesService, useValue: serviceMock }],
    }).compile();

    controller = module.get<ClientesController>(ClientesController);
  });

  it('debe estar definido', () => {
    expect(controller).toBeDefined();
  });
});
