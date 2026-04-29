import {
  Component,
  inject,
  signal,
  computed,
  OnInit,
  OnDestroy,
  ChangeDetectionStrategy,
  ElementRef,
  viewChild,
  PLATFORM_ID,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';
import { CURRENCIES, Currency } from '../../../core/models/currency.interface';
import { NAV_ITEMS } from '../../../core/models/nav-item.interface';
import { MarketService } from '../../../core/services/market.service';
import { AuthService } from '../../../core/auth/auth.service';
import { ZakatStoreService } from '../../../core/services/zakat-store.service';

/**
 * GlobalHeaderComponent
 *
 * Responsibilities:
 *  - Display real-time gold price (عيار 24) from MarketService
 *  - Currency switcher (rate conversion, flag, locale-aware formatting)
 *  - Responsive nav (desktop + mobile drawer with focus trap & a11y)
 *  - Auth state display (consumed from AuthService)
 *  - Plan switching (Individual / Business)
 */
@Component({
  selector: 'app-global-header',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './global-header.component.html',
  styleUrl: './global-header.component.css',
})
export class GlobalHeaderComponent implements OnInit, OnDestroy {
  // ─── Services ────────────────────────────────────────────────────────────
  private readonly market = inject(MarketService);
  private readonly auth = inject(AuthService);
  protected readonly store = inject(ZakatStoreService);
  private readonly router = inject(Router);
  private readonly platformId = inject(PLATFORM_ID);

  // ─── Template References (for focus trap) ────────────────────────────────
  readonly drawerFirstFocusable = viewChild<ElementRef<HTMLElement>>('drawerFirstFocusable');
  readonly drawerLastFocusable = viewChild<ElementRef<HTMLElement>>('drawerLastFocusable');

  // ─── Constants (no mutation needed → readonly) ───────────────────────────
  readonly currencies: readonly Currency[] = CURRENCIES;
  readonly navItems = NAV_ITEMS;

  // ─── UI State ────────────────────────────────────────────────────────────
  readonly mobileOpen = signal(false);
  readonly currencyMenuOpen = signal(false);
  
  readonly isLoggedIn = this.auth.isAuthenticated;
  readonly isProUser = this.auth.isProUser;
  readonly userName = computed(() => this.auth.currentUser()?.companyName ?? 'مستخدم');

  // ─── Currency ────────────────────────────────────────────────────────────
  readonly selectedCurrency = signal<Currency>(CURRENCIES[0]);

  /**
   * Locale-aware formatted price string.
   */
  readonly displayPrice = computed<string>(() => {
    const basePrice = this.market.goldPrices()['24'] ?? 0;
    const currency = this.selectedCurrency();
    const converted = basePrice * currency.rate;

    return new Intl.NumberFormat(currency.locale, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(converted);
  });

  // ─── Safe userName ─────────────────
  readonly safeUserInitial = computed<string>(() => {
    const name = this.userName().trim();
    return [...name][0] ?? '؟';
  });

  // ─── Event Listeners ─────────────────────────────────────────────────────
  private readonly _onKeydown = (e: KeyboardEvent): void => {
    if (e.key === 'Escape') {
      if (this.currencyMenuOpen()) {
        this.currencyMenuOpen.set(false);
        return;
      }
      if (this.mobileOpen()) {
        this.closeMobileMenu();
      }
    }

    if (this.mobileOpen() && e.key === 'Tab') {
      this._trapFocus(e);
    }
  };

  // ─── Lifecycle ───────────────────────────────────────────────────────────
  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      document.addEventListener('keydown', this._onKeydown);
    }
  }

  ngOnDestroy(): void {
    if (isPlatformBrowser(this.platformId)) {
      document.removeEventListener('keydown', this._onKeydown);
    }
  }

  // ─── Methods ─────────────────────────────────────────────────────────────
  toggleMobileMenu(): void {
    const next = !this.mobileOpen();
    this.mobileOpen.set(next);
    if (!next) this.currencyMenuOpen.set(false);

    if (isPlatformBrowser(this.platformId)) {
      document.body.style.overflow = next ? 'hidden' : '';
    }
  }

  closeMobileMenu(): void {
    this.mobileOpen.set(false);
    this.currencyMenuOpen.set(false);
    if (isPlatformBrowser(this.platformId)) {
      document.body.style.overflow = '';
    }
  }

  toggleAuth(): void {
    if (this.isLoggedIn()) {
      this.logout();
    } else {
      this.auth.loginSimulation('pro@nisab.com', true);
    }
  }

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/']);
    this.closeMobileMenu();
  }



  toggleCurrencyMenu(): void {
    this.currencyMenuOpen.update(v => !v);
  }

  selectCurrency(currency: Currency): void {
    this.selectedCurrency.set(currency);
    this.currencyMenuOpen.set(false);
  }

  private _trapFocus(e: KeyboardEvent): void {
    const first = this.drawerFirstFocusable()?.nativeElement;
    const last = this.drawerLastFocusable()?.nativeElement;
    if (!first || !last) return;

    if (e.shiftKey) {
      if (document.activeElement === first) {
        e.preventDefault();
        last.focus();
      }
    } else {
      if (document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  }
}
