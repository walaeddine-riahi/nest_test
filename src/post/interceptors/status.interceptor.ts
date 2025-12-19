import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable()
export class StatusInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(
      map((data) => {
        if (data) {
          // Si c'est un tableau de posts
          if (Array.isArray(data)) {
            return data.map((post) => this.filterByStatus(post));
          }
          // Si c'est un seul post
          return this.filterByStatus(data);
        }
        return data;
      }),
    );
  }

  private filterByStatus(post: any) {
    if (!post) {
      return post;
    }

    // Convertir le document Mongoose en objet JavaScript simple
    const plainObject = post.toJSON ? post.toJSON() : post;

    // Si status est false, retourner seulement le titre
    if (plainObject.status === false) {
      return {
        title: plainObject.title,
      };
    }

    // Si status est true, retourner l'objet complet
    return plainObject;
  }
}
