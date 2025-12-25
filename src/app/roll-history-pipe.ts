import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'rollHistory',
})
export class RollHistoryPipe implements PipeTransform {

  transform(value: unknown, ...args: unknown[]): unknown {
    return null;
  }

}
