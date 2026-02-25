import { ArgumentMetadata, Injectable, PipeTransform } from '@nestjs/common';
// Los pipes no es necesario agregarlos al AppModule
// A menos de que los vayas a usar globalmente, en ese caso si es necesario agregarlo al AppModule
@Injectable()
export class UppercasepipePipe implements PipeTransform {
  transform(value: string) {
    return value.toUpperCase();
  }
}
