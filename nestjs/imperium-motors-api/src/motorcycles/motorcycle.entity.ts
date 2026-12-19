import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Category } from '../categories/category.entity';

@Entity('motorcycles')
export class Motorcycle {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ length: 100 })
  model!: string;

  @Column({ length: 80 })
  brand!: string;

  @Column({ unique: true, length: 20 })
  plate!: string;

  @Column({ type: 'integer' })
  displacement!: number;

  @Column({ type: 'double precision' })
  price!: number;

  @Column({ length: 20, default: 'available' })
  status!: string;

  @ManyToOne(() => Category, (category) => category.motorcycles, {
    nullable: false,
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'category_id' })
  category!: Category;

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date;
}
