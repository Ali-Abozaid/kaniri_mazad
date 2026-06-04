import { Injectable } from '@angular/core';
import {
  AdminAuctionRow,
  Auction,
  DirectListing,
  Organization,
} from '../models/auction.model';

@Injectable({ providedIn: 'root' })
export class MockDataService {
  private readonly now = Date.now();

  readonly heroSlides = [
    {
      title: 'مزادات سيارات حكومية معتمدة',
      subtitle: 'شارك في المزادات الرسمية بثقة وشفافية كاملة',
      image:
        'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1400&q=80',
      cta: 'استكشف المزادات',
      link: '/auctions/1',
    },
    {
      title: 'بيع مباشر للأفراد والشركات',
      subtitle: 'أضف سلعتك وانتظر موافقة الإدارة — بسهولة وأمان',
      image:
        'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=1400&q=80',
      cta: 'تصفح البيع المباشر',
      link: '/',
    },
    {
      title: 'مزايدة لحظية — شاهد الأسعار تتحرك',
      subtitle: 'ادفع العربون وشارك في المزاد مباشرةً',
      image:
        'https://images.unsplash.com/photo-1583121274602-3e2820c50d88?w=1400&q=80',
      cta: 'جرّب المزاد الآن',
      link: '/auctions/1',
    },
  ];

  readonly auctions: Auction[] = [
    {
      id: '1',
      title: 'تويوتا كامري 2022',
      subtitle: 'فل كامل — حالة ممتازة',
      images: [
        'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=900&q=80',
        'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=900&q=80',
        'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=900&q=80',
      ],
      specs: [
        { label: 'الموديل', value: '2022' },
        { label: 'اللون', value: 'أبيض لؤلؤي' },
        { label: 'الممشى', value: '45,000 كم' },
        { label: 'ناقل الحركة', value: 'أوتوماتيك' },
        { label: 'الوقود', value: 'بنزين' },
        { label: 'الحالة', value: 'ممتازة' },
      ],
      startPrice: 10000,
      currentPrice: 11250,
      estimatedValue: 12000,
      depositPercent: 10,
      endDate: new Date(this.now + 5 * 60 * 1000),
      status: 'active',
      bidCount: 18,
      organization: 'وزارة المالية',
      featured: true,
    },
    {
      id: '2',
      title: 'نيسان باترول 2021',
      subtitle: 'Platinum — 8 سلندر',
      images: [
        'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=900&q=80',
      ],
      specs: [
        { label: 'الموديل', value: '2021' },
        { label: 'اللون', value: 'أسود' },
        { label: 'الممشى', value: '62,000 كم' },
      ],
      startPrice: 18500,
      currentPrice: 19800,
      estimatedValue: 22000,
      depositPercent: 10,
      endDate: new Date(this.now + 5 * 60 * 60 * 1000),
      status: 'active',
      bidCount: 24,
      organization: 'شركة النفط العمانية',
    },
    {
      id: '3',
      title: 'هوندا أكورد 2020',
      subtitle: 'Sport — فحص شامل',
      images: [
        'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=900&q=80',
      ],
      specs: [
        { label: 'الموديل', value: '2020' },
        { label: 'اللون', value: 'فضي' },
      ],
      startPrice: 7500,
      currentPrice: 8200,
      estimatedValue: 9000,
      depositPercent: 10,
      endDate: new Date(this.now + 25 * 60 * 1000),
      status: 'ending_soon',
      bidCount: 31,
      organization: 'بلدية مسقط',
    },
    {
      id: '4',
      title: 'لكزس ES 350 2019',
      subtitle: 'فاخرة — صيانة الوكالة',
      images: [
        'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=900&q=80',
      ],
      specs: [{ label: 'الموديل', value: '2019' }],
      startPrice: 14000,
      currentPrice: 14000,
      estimatedValue: 16000,
      depositPercent: 10,
      endDate: new Date(this.now + 24 * 60 * 60 * 1000),
      status: 'active',
      bidCount: 5,
      organization: 'جهة حكومية',
    },
  ];

  readonly directListings: DirectListing[] = [
    {
      id: 'd1',
      title: 'شقة 3 غرف — الخوير',
      category: 'عقارات',
      price: 85000,
      image: '/listings/apartment.jpg',
      seller: 'أحمد المعمري',
      location: 'مسقط',
    },
    {
      id: 'd2',
      title: 'طقم جلوس فاخر',
      category: 'أثاث',
      price: 450,
      image: '/listings/sofa.jpg',
      seller: 'سارة الحارثية',
      location: 'صلالة',
    },
    {
      id: 'd3',
      title: 'iPhone 15 Pro Max',
      category: 'أجهزة',
      price: 380,
      image: '/listings/phone.jpg',
      seller: 'محمد البلوشي',
      location: 'نزوى',
    },
    {
      id: 'd4',
      title: 'مزرعة 5000 م² — بركاء',
      category: 'عقارات',
      price: 120000,
      image: '/listings/farm.jpg',
      seller: 'خالد الشحي',
      location: 'بركاء',
    },
  ];

  readonly organizations: Organization[] = [
    {
      id: 'o1',
      name: 'وزارة المالية',
      logo: 'https://ui-avatars.com/api/?name=MOF&background=c8102e&color=fff&size=128',
      auctionCount: 12,
    },
    {
      id: 'o2',
      name: 'شركة النفط العمانية',
      logo: 'https://ui-avatars.com/api/?name=PDO&background=007a3d&color=fff&size=128',
      auctionCount: 8,
    },
    {
      id: 'o3',
      name: 'بلدية مسقط',
      logo: 'https://ui-avatars.com/api/?name=MM&background=1a1a2e&color=fff&size=128',
      auctionCount: 15,
    },
    {
      id: 'o4',
      name: 'هيئة تنظيم الخدمات',
      logo: 'https://ui-avatars.com/api/?name=TRA&background=c8102e&color=fff&size=128',
      auctionCount: 6,
    },
  ];

  readonly adminStats = {
    activeAuctions: 24,
    pendingApproval: 7,
    totalRevenue: 458750,
    totalBids: 892,
    monthlyGrowth: 18.5,
  };

  readonly adminAuctions: AdminAuctionRow[] = [
    {
      id: '1',
      title: 'تويوتا كامري 2022',
      organization: 'وزارة المالية',
      startPrice: 10000,
      status: 'active',
      bids: 18,
      endDate: new Date(this.now + 2 * 60 * 60 * 1000),
    },
    {
      id: '5',
      title: 'مزاد أصول مستعملة',
      organization: 'جهة خاصة',
      startPrice: 5000,
      status: 'pending',
      bids: 0,
      endDate: new Date(this.now + 7 * 24 * 60 * 60 * 1000),
    },
    {
      id: '6',
      title: 'شاحنات نقل — دفعة 2024',
      organization: 'بلدية مسقط',
      startPrice: 35000,
      status: 'pending',
      bids: 0,
      endDate: new Date(this.now + 14 * 24 * 60 * 60 * 1000),
    },
    {
      id: '3',
      title: 'هوندا أكورد 2020',
      organization: 'بلدية مسقط',
      startPrice: 7500,
      status: 'active',
      bids: 31,
      endDate: new Date(this.now + 25 * 60 * 1000),
    },
    {
      id: '7',
      title: 'معدات مكتبية',
      organization: 'وزارة التربية',
      startPrice: 1200,
      status: 'ended',
      bids: 14,
      endDate: new Date(this.now - 2 * 24 * 60 * 60 * 1000),
    },
  ];

  getAuctionById(id: string): Auction | undefined {
    return this.auctions.find((a) => a.id === id);
  }

  getLiveAuctions(): Auction[] {
    return this.auctions.filter((a) => a.status === 'active');
  }

  getEndingSoonAuctions(): Auction[] {
    return this.auctions.filter((a) => a.status === 'ending_soon');
  }
}
