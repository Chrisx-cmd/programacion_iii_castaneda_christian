import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Category } from './category.entity';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category)
    private readonly categoryRepository: Repository<Category>,
  ) {}

  async create(dto: CreateCategoryDto): Promise<Category> {
    const name = dto.name.trim();
    const existing = await this.categoryRepository.findOne({ where: { name } });
    if (existing) {
      throw new ConflictException(`La categoría "${name}" ya existe`);
    }

    const category = this.categoryRepository.create({
      name,
      description: dto.description?.trim() ?? '',
      isActive: dto.isActive ?? true,
    });
    return this.categoryRepository.save(category);
  }

  findAll(): Promise<Category[]> {
    return this.categoryRepository.find({
      relations: { motorcycles: true },
      order: { name: 'ASC' },
    });
  }

  async findOne(id: string): Promise<Category> {
    const category = await this.categoryRepository.findOne({
      where: { id },
      relations: { motorcycles: true },
    });
    if (!category) {
      throw new NotFoundException(`No existe la categoría con id ${id}`);
    }
    return category;
  }

  async update(id: string, dto: UpdateCategoryDto): Promise<Category> {
    const category = await this.findOne(id);
    if (dto.name !== undefined) {
      const name = dto.name.trim();
      const existing = await this.categoryRepository.findOne({
        where: { name },
      });
      if (existing && existing.id !== id) {
        throw new ConflictException(`La categoría "${name}" ya existe`);
      }
      category.name = name;
    }
    if (dto.description !== undefined)
      category.description = dto.description.trim();
    if (dto.isActive !== undefined) category.isActive = dto.isActive;
    return this.categoryRepository.save(category);
  }

  async remove(id: string): Promise<void> {
    const category = await this.findOne(id);
    if (category.motorcycles.length > 0) {
      throw new ConflictException(
        'No se puede eliminar una categoría que todavía tiene motocicletas. Reasígnalas o elimínalas primero.',
      );
    }
    await this.categoryRepository.remove(category);
  }
}
