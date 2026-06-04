import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'omrCurrency', standalone: true })
export class OmrCurrencyPipe implements PipeTransform {
  transform(value: number | null | undefined): string {
    if (value == null) return '0.000 ر.ع.';
    return (
      new Intl.NumberFormat('ar-OM', {
        minimumFractionDigits: 3,
        maximumFractionDigits: 3,
      }).format(value) + ' ر.ع.'
    );
  }
}
