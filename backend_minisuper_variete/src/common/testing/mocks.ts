export const createRepositoryMock = () => ({
    find: jest.fn(),
    findOne: jest.fn(),
    save: jest.fn(),
    findOneBy: jest.fn(),
    softRemove: jest.fn(),


});
export const createQueryBuilderMock = () => ({
});
export const createServiceMock = () => ({
  create: jest.fn(),
  findAll: jest.fn(),
  findOne: jest.fn(),
  update: jest.fn(),
  remove: jest.fn(),
  cancelar: jest.fn(),

});
export const createDataSourceMock = () => ({
  transaction: jest.fn(),
  createQueryRunner: jest.fn(),
});