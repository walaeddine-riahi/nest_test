import { IsString, IsNumber, IsNotEmpty } from 'class-validator';

export class CreateVoitureDto {
  @IsNotEmpty({ message: 'La marque est obligatoire' })
  @IsString({ message: 'La marque doit être une chaîne de caractères' })
  marque: string;

  @IsNotEmpty({ message: 'Le prix est obligatoire' })
  @IsNumber({}, { message: 'Le prix doit être un nombre' })
  prix: number;
}
