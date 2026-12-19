import {
  IsIn,
  IsInt,
  IsNumber,
  IsOptional,
  IsString,
  IsUUID,
  Length,
  Min,
} from 'class-validator';

export class CreateMotorcycleDto {
  @IsString()
  @Length(2, 100)
  model!: string;

  @IsString()
  @Length(2, 80)
  brand!: string;

  @IsString()
  @Length(3, 20)
  plate!: string;

  @IsInt()
  @Min(1)
  displacement!: number;

  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  price!: number;

  @IsOptional()
  @IsIn(['available', 'reserved', 'maintenance'])
  status?: string;

  @IsUUID()
  categoryId!: string;
}
