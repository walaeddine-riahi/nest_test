import { IsString, IsOptional, MinLength, IsBoolean } from 'class-validator';

export class UpdatePostDto {
  @IsOptional()
  @IsString({ message: 'Le titre doit être une chaîne de caractères' })
  @MinLength(5, { message: 'Le titre doit contenir au moins 5 caractères' })
  title?: string;

  @IsOptional()
  @IsString({ message: 'La description doit être une chaîne de caractères' })
  @MinLength(10, { message: 'La description doit contenir au moins 10 caractères' })
  description?: string;

  @IsOptional()
  @IsBoolean({ message: 'Le status doit être un booléen' })
  status?: boolean;
}
