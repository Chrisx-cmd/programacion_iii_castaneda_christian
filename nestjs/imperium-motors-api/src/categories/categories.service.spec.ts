import { ConflictException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Category } from './category.entity';
import { CategoriesService } from './categories.service';

describe('CategoriesService', () => {
  let service: CategoriesService;
  let repository: {
    findOne: jest.Mock;
    create: jest.Mock;
    save: jest.Mock;
    find: jest.Mock;
    remove: jest.Mock;
  };

  beforeEach(() => {
    repository = {
      findOne: jest.fn(),
      create: jest.fn(),
      save: jest.fn(),
      find: jest.fn(),
      remove: jest.fn(),
    };
    service = new CategoriesService(
      repository as unknown as Repository<Category>,
    );
  });

  it('creates a category with normalized text and defaults', async () => {
    const category = { id: 'category-id', name: 'Urbana' } as Category;
    repository.findOne.mockResolvedValue(null);
    repository.create.mockReturnValue(category);
    repository.save.mockResolvedValue(category);

    await expect(service.create({ name: ' Urbana ' })).resolves.toBe(category);

    expect(repository.create).toHaveBeenCalledWith({
      name: 'Urbana',
      description: '',
      isActive: true,
    });
  });

  it('prevents deleting a category that contains motorcycles', async () => {
    const category = {
      id: 'category-id',
      motorcycles: [{ id: 'motorcycle-id' }],
    } as Category;
    repository.findOne.mockResolvedValue(category);

    await expect(service.remove('category-id')).rejects.toBeInstanceOf(
      ConflictException,
    );
    expect(repository.remove).not.toHaveBeenCalled();
  });
});
