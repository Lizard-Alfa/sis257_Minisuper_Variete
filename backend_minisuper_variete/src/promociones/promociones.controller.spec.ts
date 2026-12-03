import { Test, TestingModule } from '@nestjs/testing';
import { PromocionesController } from './promociones.controller';
import { PromocionesService } from './promociones.service';
import { createServiceMock } from '../common/testing/mocks';


describe('PromocionesController', () => {
  let controller: PromocionesController;
   const serviceMock = createServiceMock();

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PromocionesController],
      providers: [{ provide: PromocionesService, useValue: serviceMock }],
    }).compile();

    controller = module.get<PromocionesController>(PromocionesController);
  });

  it('debe estar definido', () => {
    expect(controller).toBeDefined();
  });
});
