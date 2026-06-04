import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MockDataService } from '../../core/services/mock-data.service';
import { AdminAuctionRow } from '../../core/models/auction.model';
import { OmrCurrencyPipe } from '../../shared/pipes/omr-currency.pipe';
import { TimeLeftPipe } from '../../shared/pipes/time-left.pipe';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [RouterLink, OmrCurrencyPipe, TimeLeftPipe],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.css',
})
export class AdminComponent {
  private readonly mock = inject(MockDataService);

  readonly stats = this.mock.adminStats;
  auctions = signal<AdminAuctionRow[]>([...this.mock.adminAuctions]);

  readonly chartBars = [
    { month: 'يناير', value: 65 },
    { month: 'فبراير', value: 78 },
    { month: 'مارس', value: 52 },
    { month: 'أبريل', value: 90 },
    { month: 'مايو', value: 85 },
    { month: 'يونيو', value: 95 },
  ];

  approve(id: string): void {
    this.auctions.update((rows) =>
      rows.map((r) => (r.id === id ? { ...r, status: 'active' as const } : r))
    );
  }

  reject(id: string): void {
    this.auctions.update((rows) => rows.filter((r) => r.id !== id));
  }

  statusLabel(status: string): string {
    const map: Record<string, string> = {
      active: 'نشط',
      pending: 'بانتظار الموافقة',
      ended: 'منتهي',
    };
    return map[status] ?? status;
  }
}
