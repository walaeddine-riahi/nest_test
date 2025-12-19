import { PipeTransform, Injectable, BadRequestException } from '@nestjs/common';

@Injectable()
export class PrixValidationPipe implements PipeTransform {
  transform(value: any) {
    if (value.prix !== undefined) {
      const prix = Number(value.prix);
      if (isNaN(prix)) {
        throw new BadRequestException('Le prix doit être un nombre valide');
      }
      value.prix = prix;
    }
    return value;
  }
}
