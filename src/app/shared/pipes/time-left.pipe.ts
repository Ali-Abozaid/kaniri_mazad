import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'timeLeft', standalone: true, pure: false })
export class TimeLeftPipe implements PipeTransform {
  transform(endDate: Date | string | null | undefined): string {
    if (!endDate) return '—';
    const end = endDate instanceof Date ? endDate : new Date(endDate);
    const diff = end.getTime() - Date.now();

    if (diff <= 0) return 'انتهى';

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    if (days > 0) return `${days} ي ${hours}:${this.pad(minutes)}:${this.pad(seconds)}`;
    return `${hours}:${this.pad(minutes)}:${this.pad(seconds)}`;
  }

  private pad(n: number): string {
    return n.toString().padStart(2, '0');
  }
}
