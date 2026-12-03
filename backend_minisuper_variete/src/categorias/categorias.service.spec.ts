import { Test, TestingModule } from '@nestjs/testing';
import { CategoriasService } from './categorias.service';
import { createRepositoryMock } from '../common/testing/mocks';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Categoria } from './entities/categoria.entity';
import { ConflictException, NotFoundException } from '@nestjs/common';
import e from 'express';

describe('CategoriasService', () => {
  let service: CategoriasService;
  const categoria = { id: 1, nombre: 'limpieza' };
  const repositoryMock = createRepositoryMock();

  beforeEach(async () => {
    jest.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [ CategoriasService, { provide: getRepositoryToken(Categoria), useValue: repositoryMock }],
    }).compile();

    service = module.get<CategoriasService>(CategoriasService);
  });

  it('debe estar definido', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('debe crear una categoria nueva', async () => {
      repositoryMock.findOneBy.mockResolvedValue(null);
      repositoryMock.save.mockResolvedValue(categoria);

      const resultado = await service.create({
        nombre: 'limpieza',  
      });

      expect(resultado).toEqual(categoria);
      expect(repositoryMock.save).toHaveBeenCalled();
    });

    it('debe lanzaar ConflictException si el nombre ya existe', async () => {
      repositoryMock.findOneBy.mockResolvedValue(categoria);

      await expect(
        service.create({ nombre: 'limpieza'}),
      ).rejects.toThrow(ConflictException);
      expect(repositoryMock.save).not.toHaveBeenCalled();
    });
  });
  describe('findAll', () => {
    it('debe retornar todas las categorias', async () => {
      repositoryMock.find.mockResolvedValue([categoria]);

      const resultado = await service.findAll();

      expect(resultado).toEqual([categoria]);
    });
  });
  describe('findOne', () => {
    it('debe retornar una categoria por su id', async () => {
      repositoryMock.findOneBy.mockResolvedValue(categoria);

      const resultado = await service.findOne(1);

      expect(resultado).toEqual(categoria);
      expect(repositoryMock.findOneBy).toHaveBeenCalledWith({ id: 1 });
    });
    it('debe lanzar NotFoundException si la categoria no existe', async () => {
      repositoryMock.findOneBy.mockResolvedValue(null);

      await expect(service.findOne(1)).rejects.toThrow(NotFoundException);
    });
  });
  describe('update', () => {
    it('debe actualizar una categoria', async () => {
      const updateCategoria = { ...categoria, nombre: 'limpieza' };
      repositoryMock.findOneBy.mockResolvedValue(categoria);
      repositoryMock.save.mockResolvedValue(updateCategoria);

      const resultado = await service.update(1, { nombre: 'limpieza' });
      expect(resultado).toEqual(updateCategoria);
      expect(repositoryMock.save).toHaveBeenCalledWith(updateCategoria);
    });
    it('debe lanzar NotFoundException si la categoria no existe', async () => {
      repositoryMock.findOneBy.mockResolvedValue(null);

      await expect(service.update(1, { nombre: 'limpieza' })).rejects.toThrow(NotFoundException);
    });
  });
  describe('remove', () => {
    it('debe eliminar una categoria', async () => {
      repositoryMock.findOneBy.mockResolvedValue(categoria);
      repositoryMock.softRemove.mockResolvedValue(categoria);

      const resultado = await service.remove(1);
      expect(resultado).toEqual(categoria);
      expect(repositoryMock.softRemove).toHaveBeenCalledWith(categoria);
    });
    it('debe lanzar NotFoundException si la categoria no existe', async () => {
      repositoryMock.findOneBy.mockResolvedValue(null);

      await expect(service.remove(1)).rejects.toThrow(NotFoundException);
    });
  });
});
