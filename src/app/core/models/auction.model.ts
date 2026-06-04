export type AuctionStatus = 'active' | 'ending_soon' | 'ended' | 'pending';

export interface AuctionSpec {
  label: string;
  value: string;
}

export interface Auction {
  id: string;
  title: string;
  subtitle: string;
  images: string[];
  specs: AuctionSpec[];
  startPrice: number;
  currentPrice: number;
  estimatedValue: number;
  depositPercent: number;
  endDate: Date;
  status: AuctionStatus;
  bidCount: number;
  organization?: string;
  featured?: boolean;
}

export interface Bid {
  id: string;
  auctionId: string;
  bidderName: string;
  amount: number;
  createdAt: Date;
  isYou?: boolean;
}

export interface DirectListing {
  id: string;
  title: string;
  category: string;
  price: number;
  image: string;
  seller: string;
  location: string;
}

export interface Organization {
  id: string;
  name: string;
  logo: string;
  auctionCount: number;
}

export interface AdminAuctionRow {
  id: string;
  title: string;
  organization: string;
  startPrice: number;
  status: 'active' | 'pending' | 'ended';
  bids: number;
  endDate: Date;
}
