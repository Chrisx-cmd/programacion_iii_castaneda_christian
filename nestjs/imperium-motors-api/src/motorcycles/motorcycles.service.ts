import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Category } from '../categories/category.entity';
import { CreateMotorcycleDto } from './dto/create-motorcycle.dto';
import { Motorcycle } from './motorcycle.entity';
import { UpdateMotorcycleDto } from './dto/update-motorcycle.dto';

@Injectable()
export class MotorcyclesService {
  constructor(
    @InjectRepository(Motorcycle)
    private readonly motorcycleRepository: Repository<Motorcycle>,
    @InjectRepository(Category)
    private readonly categoryRepository: Repository<Category>,
  ) {}

  async create(dto: CreateMotorcycleDto): Promise<Motorcycle> {
    const category = await this.findCategory(dto.categoryId);
    const motorcycle = this.motorcycleRepository.create({
      model: dto.model.trim(),
      brand: dto.brand.trim(),
      plate: dto.plate.trim().toUpperCase(),
      displacement: dto.displacement,
      price: dto.price,
      status: dto.status ?? 'available',
      category,
    });
    return this.motorcycleRepository.save(motorcycle);
  }

  findAll(): Promise<Motorcycle[]> {
    return this.motorcycleRepository.find({
      relations: { category: true },
      order: { brand: 'ASC', model: 'ASC' },
    });
  }

  async findOne(id: string): Promise<Motorcycle> {
    const motorcycle = await this.motorcycleRepository.findOne({
      where: { id },
      relations: { category: true },
    });
    if (!motorcycle) {
      throw new NotFoundException(`No existe la motocicleta con id ${id}`);
    }
    return motorcycle;
  }

  async update(id: string, dto: UpdateMotorcycleDto): Promise<Motorcycle> {
    const motorcycle = await this.findOne(id);
    if (dto.model !== undefined) motorcycle.model = dto.model.trim();
    if (dto.brand !== undefined) motorcycle.brand = dto.brand.trim();
    if (dto.plate !== undefined)
      motorcycle.plate = dto.plate.trim().toUpperCase();
    if (dto.displacement !== undefined)
      motorcycle.displacement = dto.displacement;
    if (dto.price !== undefined) motorcycle.price = dto.price;
    if (dto.status !== undefined) motorcycle.status = dto.status;
    if (dto.categoryId !== undefined) {
      motorcycle.category = await this.findCategory(dto.categoryId);
    }
    return this.motorcycleRepository.save(motorcycle);
  }

  async remove(id: string): Promise<void> {
    const motorcycle = await this.findOne(id);
    await this.motorcycleRepository.remove(motorcycle);
  }

  private async findCategory(id: string): Promise<Category> {
    const category = await this.categoryRepository.findOne({ where: { id } });
    if (!category) {
      throw new NotFoundException(`No existe la categoría con id ${id}`);
    }
    return category;
  }
}
