import { Pipe, PipeTransform } from '@angular/core';
import { Painting } from '../models/painting';

@Pipe({
  name: 'dimensions',
  standalone: true
})
export class DimensionsPipe implements PipeTransform {
  transform(painting: Painting): string {
    return `${this.format(painting.width)} x ${this.format(painting.height)} см`;
  }

  private format(value: number): string {
    return Number.isInteger(value) ? value.toString() : value.toFixed(1).replace('.', ',');
  }
}
