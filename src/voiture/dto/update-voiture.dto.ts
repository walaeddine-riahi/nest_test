import { IsString, IsNumber, IsOptional } from 'class-validator';

export class UpdateVoitureDto {
  @IsOptional()
  @IsString({ message: 'La marque doit être une chaîne de caractères' })
  marque?: string;

  @IsOptional()
  @IsNumber({}, { message: 'Le prix doit être un nombre' })
  prix?: number;
}
