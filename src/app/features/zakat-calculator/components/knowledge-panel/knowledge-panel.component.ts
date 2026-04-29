import { Component, inject, computed } from '@angular/core';
import { CommonModule, DecimalPipe } from '@angular/common';
import { ZakatStoreService } from '../../../../core/services/zakat-store.service';
import { AssetBlock, ZakatKnowledge } from '../../../../core/models/zakat.models';
import { CorporateCalculationsService } from '../../../../features/corporate/services/corporate-calc.service';
import { MarketService } from '../../../../core/services/market.service';

/**
 * 📚 KnowledgePanelComponent — لوحة المعرفة الشرعية
 *
 * يستخدم @switch لتبديل المحتوى حسب نوع الأصل النشط.
 * يحقن ZakatStoreService و MarketService عبر inject().
 * يستخدم computed() لحساب المعرفة المناسبة تلقائياً.
 */
@Component({
  selector: 'app-knowledge-panel',
  standalone: true,
  imports: [CommonModule, DecimalPipe],
  templateUrl: './knowledge-panel.component.html',
  styleUrl: './knowledge-panel.component.css'
})
export class KnowledgePanelComponent {
  protected store = inject(ZakatStoreService);
  protected market = inject(MarketService);
  protected corporate = inject(CorporateCalculationsService);

  readonly displayTotalValue = computed(() => 
    this.store.plan() === 'business' ? this.corporate.calculatedNetBase() : this.store.totalValue()
  );

  /** المعرفة الشرعية المناسبة للبلوك النشط — computed() */
  readonly knowledgeData = computed(() => {
    const block = this.store.activeBlock();
    const rules = this.store.zakatRules();
    if (!block || !rules) return null;

    const typeMap: Record<string, string> = {
      gold: 'gold',
      silver: 'gold',
      cash: 'cash',
      trade: 'trade',
      'trade-assets': 'trade',
      agriculture: 'cash',
      livestock: 'cash',
      zakat_fitr: 'fitr',
    };

    const key = typeMap[block.type] || 'cash';
    return (rules as any).knowledge[key] ?? null;
  });
}
