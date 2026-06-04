import { Injectable, OnDestroy } from '@angular/core';
import { BehaviorSubject, interval, Subscription } from 'rxjs';
import { Bid } from '../models/auction.model';

const MOCK_BIDDERS = [
  'سالم الحبسي',
  'فاطمة الرواحية',
  'يوسف البوسعيدي',
  'مريم الشحي',
  'عبدالله المعمري',
  'نورة الكندية',
  'حمد السعدي',
];

@Injectable({ providedIn: 'root' })
export class LiveBidService implements OnDestroy {
  private readonly bidsSubject = new BehaviorSubject<Bid[]>([]);
  private readonly currentPriceSubject = new BehaviorSubject<number>(0);
  private readonly endedSubject = new BehaviorSubject<boolean>(false);
  private simSub?: Subscription;
  private bidCounter = 0;

  readonly bids$ = this.bidsSubject.asObservable();
  readonly currentPrice$ = this.currentPriceSubject.asObservable();
  readonly ended$ = this.endedSubject.asObservable();

  ngOnDestroy(): void {
    this.stopSimulation();
  }

  initAuction(auctionId: string, startPrice: number, existingBids: Bid[] = []): void {
    this.stopSimulation();
    this.bidCounter = existingBids.length;
    this.endedSubject.next(false);
    this.currentPriceSubject.next(
      existingBids.length ? existingBids[0].amount : startPrice
    );
    this.bidsSubject.next([...existingBids]);
    this.startSimulation(auctionId);
  }

  placeBid(auctionId: string, amount: number): void {
    if (this.endedSubject.value) return;
    const current = this.currentPriceSubject.value;
    if (amount <= current) return;

    this.addBid(auctionId, 'أنت', amount, true);
  }

  stopSimulation(): void {
    this.simSub?.unsubscribe();
    this.simSub = undefined;
  }

  endAuction(): void {
    this.stopSimulation();
    this.endedSubject.next(true);
  }

  private startSimulation(auctionId: string): void {
    this.simSub = interval(3500 + Math.random() * 2500).subscribe(() => {
      if (this.endedSubject.value) return;

      const current = this.currentPriceSubject.value;
      const increment = [100, 150, 200, 250, 300][Math.floor(Math.random() * 5)];
      const bidder = MOCK_BIDDERS[Math.floor(Math.random() * MOCK_BIDDERS.length)];
      this.addBid(auctionId, bidder, current + increment, false);
    });
  }

  private addBid(
    auctionId: string,
    bidderName: string,
    amount: number,
    isYou: boolean
  ): void {
    this.bidCounter++;
    const bid: Bid = {
      id: `bid-${this.bidCounter}`,
      auctionId,
      bidderName,
      amount,
      createdAt: new Date(),
      isYou,
    };

    this.currentPriceSubject.next(amount);
    const updated = [bid, ...this.bidsSubject.value].slice(0, 20);
    this.bidsSubject.next(updated);
  }
}
