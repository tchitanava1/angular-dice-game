import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'rollHistory',
  standalone: true,
  pure: false,
})
export class RollHistoryPipe implements PipeTransform {
  transform(history: Array<[number, number]>): string {
    return history.map(([a, b]) => `[${a}, ${b}]`).join(' ');
  }
}
