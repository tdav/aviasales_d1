
import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';

interface Destination {
  city: string;
  country: string;
  price: number;
  imageUrl: string;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, NgOptimizedImage],
})
export class AppComponent {
  showCookieBanner = signal(true);
  activeSearchTab = signal<'flights' | 'hotels' | 'cars' | 'deals'>('flights');
  tripType = signal<'return' | 'one-way' | 'multi-city'>('return');
  
  mainDealImageIndex = signal(0);
  mainDealImages = signal([
    {
      imageUrl: 'https://picsum.photos/id/1015/800/400',
      deal: 'Santos Dumant',
      price: 786,
      date: 'May 15 - 26'
    },
    {
      imageUrl: 'https://picsum.photos/id/1016/800/400',
      deal: 'Copacabana Beach',
      price: 850,
      date: 'June 1 - 10'
    },
    {
      imageUrl: 'https://picsum.photos/id/1018/800/400',
      deal: 'Iguazu Falls',
      price: 920,
      date: 'July 20 - 28'
    }
  ]);

  popularDestinations = signal<Destination[]>([
    { city: 'Paris', country: 'France', price: 723, imageUrl: 'https://picsum.photos/id/10/400/300' },
    { city: 'Singapore', country: 'Singapore', price: 424, imageUrl: 'https://picsum.photos/id/24/400/300' },
    { city: 'Los Angeles', country: 'USA', price: 590, imageUrl: 'https://picsum.photos/id/1040/400/300' },
    { city: 'Sydney', country: 'Australia', price: 450, imageUrl: 'https://picsum.photos/id/1050/400/300' },
    { city: 'Rome', country: 'Italy', price: 456, imageUrl: 'https://picsum.photos/id/1059/400/300' },
    { city: 'Tokyo', country: 'Japan', price: 564, imageUrl: 'https://picsum.photos/id/219/400/300' },
    { city: 'Bali', country: 'Indonesia', price: 670, imageUrl: 'https://picsum.photos/id/237/400/300' },
    { city: 'London', country: 'UK', price: 500, imageUrl: 'https://picsum.photos/id/343/400/300' },
  ]);

  selectSearchTab(tab: 'flights' | 'hotels' | 'cars' | 'deals'): void {
    this.activeSearchTab.set(tab);
  }

  selectTripType(type: 'return' | 'one-way' | 'multi-city'): void {
    this.tripType.set(type);
  }

  closeCookieBanner(): void {
    this.showCookieBanner.set(false);
  }

  nextDeal(): void {
    this.mainDealImageIndex.update(current => (current + 1) % this.mainDealImages().length);
  }

  prevDeal(): void {
    this.mainDealImageIndex.update(current => (current - 1 + this.mainDealImages().length) % this.mainDealImages().length);
  }
}
