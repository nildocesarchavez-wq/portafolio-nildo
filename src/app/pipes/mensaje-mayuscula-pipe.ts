import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'mensajeMayuscula'
})
export class MensajeMayusculaPipe implements PipeTransform {
  transform(value: string): string {
    if (!value) return value;
    return `✅ ${value.toUpperCase()} ✅`;
  }
}
