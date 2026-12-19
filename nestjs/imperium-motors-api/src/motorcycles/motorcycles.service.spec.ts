import { NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Category } from '../categories/category.entity';
import { CreateMotorcycleDto } from './dto/create-motorcycle.dto';
import { Motorcycle } from './motorcycle.entity';
import { MotorcyclesService } from './motorcycles.service';

describe('MotorcyclesService', () => {
  let service: MotorcyclesService;
  let motorcycleRepository: {
    create: jest.Mock;
    save: jest.Mock;
    find: jest.Mock;
    findOne: jest.Mock;
    remove: jest.Mock;
  };
  let categoryRepository: { findOne: jest.Mock };

  beforeEach(() => {
    motorcycleRepository = {
      create: jest.fn(),
      save: jest.fn(),
      find: jest.fn(),
      findOne: jest.fn(),
      remove: jest.fn(),
    };
    categoryRepository = { findOne: jest.fn() };
    service = new MotorcyclesService(
      motorcycleRepository as unknown as Repository<Motorcycle>,
      categoryRepository as unknown as Repository<Category>,
    );
  });

  it('creates a motorcycle linked to its parent category', async () => {
    const category = { id: 'category-id', name: 'Urbana' } as Category;
    const motorcycle = { id: 'motorcycle-id', category } as Motorcycle;
    const dto: CreateMotorcycleDto = {
      model: 'Honda CB125F',
      brand: 'Honda',
      plate: 'im-125-a',
      displacement: 125,
      price: 2200,
      categoryId: 'category-id',
    };
    categoryRepository.findOne.mockResolvedValue(category);
    motorcycleRepository.create.mockReturnValue(motorcycle);
    motorcycleRepository.save.mockResolvedValue(motorcycle);

    await expect(service.create(dto)).resolves.toBe(motorcycle);
    expect(motorcycleRepository.create).toHaveBeenCalledWith({
      model: 'Honda CB125F',
      brand: 'Honda',
      plate: 'IM-125-A',
      displacement: 125,
      price: 2200,
      status: 'available',
      category,
    });
  });

  it('rejects a motorcycle assigned to a missing category', async () => {
    categoryRepository.findOne.mockResolvedValue(null);

    await expect(
      service.create({
        model: 'Honda CB125F',
        brand: 'Honda',
        plate: 'IM-125-A',
        displacement: 125,
        price: 2200,
        categoryId: 'missing-category',
      }),
    ).rejects.toBeInstanceOf(NotFoundException);
    expect(motorcycleRepository.save).not.toHaveBeenCalled();
  });
});
