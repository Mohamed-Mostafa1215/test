import { Injectable, signal, computed, inject } from '@angular/core';
import { B2BWorkspace, TradeAsset } from '../../../core/models/b2b-workspace.model';
import { MarketService } from '../../../core/services/market.service';

/**
 * 💼 CorporateCalculationsService — محرك حسابات الشركات
 *
 * مسؤول عن تحويل بيانات المخزون والديون التجارية إلى وعاء زكوي دقيق.
 */
@Injectable({
  providedIn: 'root'
})
export class CorporateCalculationsService {
  private market = inject(MarketService);

  readonly workspace = signal<B2BWorkspace | null>(null);
  readonly tradeAssets = signal<TradeAsset[]>([]);

  // إجمالي قيمة المخزون (Market Value)
  readonly totalInventoryValue = computed(() => 
    this.tradeAssets().reduce((acc, asset) => acc + asset.totalMarketValueEGP, 0)
  );

  // الوعاء الزكوي (Net Zakat Base) = (مخزون + كاش + ديون للشركة) - (ديون على الشركة)
  readonly calculatedNetBase = computed(() => {
    const ws = this.workspace();
    if (!ws) return 0;
    
    return (this.totalInventoryValue() + ws.cashInHandEGP + ws.receivablesEGP) - ws.payableDebtsEGP;
  });

  // الزكاة المستحقة (2.5%)
  readonly calculatedZakatDue = computed(() => {
    const base = this.calculatedNetBase();
    const nisab = this.market.NISAB_GOLD_GRAMS * (this.market.goldPrices()?.['24'] || 0);
    
    return base >= nisab ? base * 0.025 : 0;
  });

  addTradeAsset(asset: Partial<TradeAsset>) {
    const newAsset: TradeAsset = {
      id: crypto.randomUUID(),
      name: asset.name || 'بضاعة جديدة',
      category: asset.category || 'عام',
      quantity: asset.quantity || 0,
      unitPriceEGP: asset.unitPriceEGP || 0,
      totalMarketValueEGP: (asset.quantity || 0) * (asset.unitPriceEGP || 0)
    };
    this.tradeAssets.update(assets => [...assets, newAsset]);
  }

  updateWorkspace(updates: Partial<B2BWorkspace>) {
    this.workspace.update(ws => ws ? { ...ws, ...updates } : null);
  }
}
