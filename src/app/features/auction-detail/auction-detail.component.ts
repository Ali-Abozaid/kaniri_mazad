import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AsyncPipe, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { MockDataService } from '../../core/services/mock-data.service';
import { LiveBidService } from '../../core/services/live-bid.service';
import { Auction, Bid } from '../../core/models/auction.model';
import { OmrCurrencyPipe } from '../../shared/pipes/omr-currency.pipe';
import { TimeLeftPipe } from '../../shared/pipes/time-left.pipe';

@Component({
  selector: 'app-auction-detail',
  standalone: true,
  imports: [RouterLink, AsyncPipe, DatePipe, FormsModule, OmrCurrencyPipe, TimeLeftPipe],
  templateUrl: './auction-detail.component.html',
  styleUrl: './auction-detail.component.css',
})
export class AuctionDetailComponent implements OnInit, OnDestroy {
  private readonly route = inject(ActivatedRoute);
  private readonly mock = inject(MockDataService);
  private readonly liveBid = inject(LiveBidService);

  auction?: Auction;
  depositPaid = false;
  payingDeposit = false;
  bidAmount = 0;
  minIncrement = 100;
  activeImage = 0;
  showWinModal = false;

  readonly bids$ = this.liveBid.bids$;
  readonly currentPrice$ = this.liveBid.currentPrice$;
  readonly ended$ = this.liveBid.ended$;

  private subs = new Subscription();
  private countdownTimer?: ReturnType<typeof setInterval>;
  forceUpdate = 0;

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id') ?? '1';
    this.auction = this.mock.getAuctionById(id) ?? this.mock.auctions[0];

    const seedBids: Bid[] = [
      {
        id: 'seed-1',
        auctionId: this.auction.id,
        bidderName: 'سالم الحبسي',
        amount: this.auction.currentPrice,
        createdAt: new Date(Date.now() - 120000),
      },
      {
        id: 'seed-2',
        auctionId: this.auction.id,
        bidderName: 'فاطمة الرواحية',
        amount: this.auction.currentPrice - 200,
        createdAt: new Date(Date.now() - 300000),
      },
    ];

    this.liveBid.initAuction(this.auction.id, this.auction.startPrice, seedBids);
    this.bidAmount = this.auction.currentPrice + this.minIncrement;

    this.subs.add(
      this.currentPrice$.subscribe((price) => {
        this.bidAmount = price + this.minIncrement;
      })
    );

    this.countdownTimer = setInterval(() => {
      this.forceUpdate++;
      if (this.auction && new Date(this.auction.endDate).getTime() <= Date.now()) {
        this.liveBid.endAuction();
      }
    }, 1000);

    this.subs.add(
      this.ended$.subscribe((ended) => {
        if (ended) {
          setTimeout(() => (this.showWinModal = true), 800);
        }
      })
    );
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
    this.liveBid.stopSimulation();
    if (this.countdownTimer) clearInterval(this.countdownTimer);
  }

  get depositAmount(): number {
    if (!this.auction) return 0;
    return (this.auction.startPrice * this.auction.depositPercent) / 100;
  }

  payDeposit(): void {
    this.payingDeposit = true;
    setTimeout(() => {
      this.depositPaid = true;
      this.payingDeposit = false;
    }, 1500);
  }

  placeBid(): void {
    if (!this.auction || !this.depositPaid) return;
    this.liveBid.placeBid(this.auction.id, this.bidAmount);
  }

  selectImage(index: number): void {
    this.activeImage = index;
  }

  closeWinModal(): void {
    this.showWinModal = false;
  }
}
