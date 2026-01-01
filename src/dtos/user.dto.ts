import { IsNumber, IsOptional, IsString } from 'class-validator';
import { Expose } from 'class-transformer';

// @Expose() => allowed to appear in the DTO
// The `excludeExtraneousValues` option in plainToInstance function deletes any field not marked with `@Expose`.

export class CreateUserDto {
  @IsString()
  @Expose() 
  name!: string;
  @IsString()
  @Expose()
  email!: string;
  @IsNumber()
  @Expose()
  age!: number;
}

export class UpdateUserDto {
  @IsString()
  @IsOptional()
  name?: string;
  @IsString()
  @IsOptional()
  email?: string;
  @IsNumber()
  @IsOptional()
  age?: number; 
}
