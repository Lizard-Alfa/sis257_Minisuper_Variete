import { Test, TestingModule } from '@nestjs/testing';
import { CategoriasController } from './categorias.controller';
import { CategoriasService } from './categorias.service';
import { createServiceMock } from '../common/testing/mocks';

describe('CategoriasController', () => {
  let controller: CategoriasController;
  const categoria = { id: 1, nombre: 'limpieza' };
  const serviceMock = createServiceMock();

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CategoriasController],
      providers: [{ provide: CategoriasService, useValue: serviceMock }],
    }).compile();

    controller = module.get<CategoriasController>(CategoriasController);
  });

  it('debe estar definido', () => {
    expect(controller).toBeDefined();
  });
    //para crear una categoria
  it('debe crear una categoria', async () => {
    const dto = { nombre: 'limpieza' };
    serviceMock.create.mockResolvedValue(categoria);
    const resultado = await controller.create(dto);
    expect(resultado).toEqual(categoria);
    expect(serviceMock.create).toHaveBeenCalledWith(dto)
  });
  //Para listar un artista
  it ('debe listar todas las categorias', async () => {
    serviceMock.findAll.mockResolvedValue([categoria]);
    const resultado = await controller.findAll();
    expect(resultado).toEqual([categoria]);
  });
  //Para listar una categoria
  it('debe listar una categoria', async () => {
    serviceMock.findOne.mockResolvedValue(categoria);
    const resultado = await controller.findOne('1');
    expect(resultado).toEqual(categoria);
    expect(serviceMock.findOne).toHaveBeenCalledWith(1);
  });
  //Para actualizar una categoria
  it('debe actualizar una categoria', async () => {
    const dto = {nombre: 'hogar'};
    serviceMock.update.mockResolvedValue({...categoria, ...dto});
    const resultado = await controller.update('1',dto);
    expect(resultado.nombre).toBe('hogar');
    expect(serviceMock.update).toHaveBeenCalledWith(1,dto);
  });
  //Para eliminar una categoria
  it('debe eliminar una categoria', async () => {
    serviceMock.remove.mockResolvedValue(categoria);
    const resultado = await controller.remove('1');
    expect(resultado).toEqual(categoria);
    expect(serviceMock.remove).toHaveBeenCalledWith(1);
  });
});
