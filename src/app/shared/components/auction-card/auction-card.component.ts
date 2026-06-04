import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Auction } from '../../../core/models/auction.model';
import { OmrCurrencyPipe } from '../../pipes/omr-currency.pipe';
import { TimeLeftPipe } from '../../pipes/time-left.pipe';

@Component({
  selector: 'app-auction-card',
  standalone: true,
  imports: [RouterLink, OmrCurrencyPipe, TimeLeftPipe],
  templateUrl: './auction-card.component.html',
  styleUrl: './auction-card.component.css',
})
export class AuctionCardComponent {
  @Input({ required: true }) auction!: Auction;
  @Input() compact = false;
}
