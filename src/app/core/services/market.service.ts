import { Injectable, inject, signal, OnDestroy, PLATFORM_ID, NgZone } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { ZakatStoreService } from './zakat-store.service';

export interface MarketRates {
  USD: number;
  EUR: number;
  SAR: number;
  GOLD_24K: number;
  SILVER_999: number;
}

// 📊 Built-in fallback rates — no BFF dependency required
const FALLBACK_RATES: MarketRates = {
  USD: 48,
  EUR: 52,
  SAR: 12.8,
  GOLD_24K: 3200,
  SILVER_999: 40
};

@Injectable({
  providedIn: 'root'
})
export class MarketService implements OnDestroy {
  private http = inject(HttpClient);
  private store = inject(ZakatStoreService);
  private platformId = inject(PLATFORM_ID);
  private zone = inject(NgZone);

  // 🟢 Rates State
  rates = signal<MarketRates>(FALLBACK_RATES);
  goldPrices = signal<Record<string, number>>({
    '24': FALLBACK_RATES.GOLD_24K,
    '21': Math.round(FALLBACK_RATES.GOLD_24K * (21 / 24)),
    '18': Math.round(FALLBACK_RATES.GOLD_24K * (18 / 24))
  });
  silverPricePerGram = signal<number>(FALLBACK_RATES.SILVER_999);
  lastUpdate = signal<string>(new Date().toISOString());

  // 📐 Constants for Nisab calculation
  readonly NISAB_GOLD_GRAMS = 85;
  readonly NISAB_SILVER_GRAMS = 595;

  private pollingInterval: any;

  constructor() {
    // Apply fallback rates immediately so UI is never empty
    this.applyRates(FALLBACK_RATES);

    if (isPlatformBrowser(this.platformId)) {
      this.startPolling();
    }
  }

  ngOnDestroy() {
    if (this.pollingInterval) {
      clearInterval(this.pollingInterval);
    }
  }

  private startPolling() {
    this.zone.runOutsideAngular(() => {
      // Try fetching live rates, but don't block on failure
      this.fetchRates();
      this.pollingInterval = setInterval(() => {
        this.zone.run(() => this.fetchRates());
      }, 60 * 60 * 1000);
    });
  }

  private fetchRates() {
    this.http.get<{ rates: MarketRates; timestamp: string }>('/api/v1/market-rates')
      .subscribe({
        next: (res) => {
          this.zone.run(() => {
            this.applyRates(res.rates);
            this.lastUpdate.set(res.timestamp);
          });
        },
        error: () => {
          // Silent fallback — mock data is already applied in constructor
          console.info('[نِصاب] Using built-in market rates (BFF unavailable).');
        }
      });
  }

  private applyRates(rates: MarketRates) {
    this.rates.set(rates);

    if (rates.GOLD_24K) {
      this.goldPrices.set({
        '24': rates.GOLD_24K,
        '21': Math.round(rates.GOLD_24K * (21 / 24)),
        '18': Math.round(rates.GOLD_24K * (18 / 24))
      });

      // Update nisab in the store based on live gold price
      this.store.nisabValueEGP.set(this.NISAB_GOLD_GRAMS * rates.GOLD_24K);
    }

    if (rates.SILVER_999) {
      this.silverPricePerGram.set(rates.SILVER_999);
    }

    // Update exchange rates on existing blocks
    const currentBlocks = this.store.blocks();
    const updatedBlocks = currentBlocks.map(block => {
      if (block.currencyCode === 'EGP') return block;
      const code = block.currencyCode as keyof MarketRates;
      if (rates[code]) {
        return { ...block, exchangeRate: rates[code] };
      }
      return block;
    });

    this.store.blocks.set(updatedBlocks);
  }
}
