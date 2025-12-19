import { PipeTransform, Injectable, BadRequestException } from '@nestjs/common';

@Injectable()
export class PostValidationPipe implements PipeTransform {
  transform(value: any) {
    // Validation du titre
    if (value.title !== undefined) {
      if (typeof value.title !== 'string' || value.title.trim().length < 5) {
        throw new BadRequestException('Le titre doit contenir au moins 5 caractères');
      }
      value.title = value.title.trim();
    }

    // Validation de la description
    if (value.description !== undefined) {
      if (typeof value.description !== 'string' || value.description.trim().length < 10) {
        throw new BadRequestException('La description doit contenir au moins 10 caractères');
      }
      value.description = value.description.trim();
    }

    return value;
  }
}
