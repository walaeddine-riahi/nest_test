import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable()
export class PrixDtInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(
      map((data) => {
        if (data) {
          // Si c'est un tableau de voitures
          if (Array.isArray(data)) {
            return data.map((voiture) => this.addDtToPrix(voiture));
          }
          // Si c'est une seule voiture
          return this.addDtToPrix(data);
        }
        return data;
      }),
    );
  }

  private addDtToPrix(voiture: any) {
    if (voiture && voiture.prix !== undefined) {
      // Convertir le document Mongoose en objet JavaScript simple
      const plainObject = voiture.toJSON ? voiture.toJSON() : voiture;
      return {
        ...plainObject,
        prixAvecDevise: `${plainObject.prix} DT`,
      };
    }
    return voiture;
  }
}
