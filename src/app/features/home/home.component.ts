import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MockDataService } from '../../core/services/mock-data.service';
import { AuctionCardComponent } from '../../shared/components/auction-card/auction-card.component';
import { OmrCurrencyPipe } from '../../shared/pipes/omr-currency.pipe';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, AuctionCardComponent, OmrCurrencyPipe],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent implements OnInit, OnDestroy {
  private readonly mock = inject(MockDataService);

  readonly heroSlides = this.mock.heroSlides;
  readonly liveAuctions = this.mock.getLiveAuctions();
  readonly endingSoon = this.mock.getEndingSoonAuctions();
  readonly allAuctions = this.mock.auctions;
  readonly directListings = this.mock.directListings;
  readonly organizations = this.mock.organizations;

  activeSlide = 0;
  private slideTimer?: ReturnType<typeof setInterval>;

  ngOnInit(): void {
    this.slideTimer = setInterval(() => {
      this.activeSlide = (this.activeSlide + 1) % this.heroSlides.length;
    }, 5000);
  }

  ngOnDestroy(): void {
    if (this.slideTimer) clearInterval(this.slideTimer);
  }

  goToSlide(index: number): void {
    this.activeSlide = index;
  }
}
