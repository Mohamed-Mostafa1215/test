import { Component, inject, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ZakatStoreService } from '../../../../core/services/zakat-store.service';
import { AssetTypeConfig } from '../../../../core/models/zakat.models';
import { PurificationFilterComponent } from '../purification-filter/purification-filter.component';
import { InventoryDepreciatorComponent } from '../inventory-depreciator/inventory-depreciator.component';
import { MarketService } from '../../../../core/services/market.service';

/**
 * 🧱 AssetWorkspaceComponent — مساحة عمل الأصول الزكوية
 *
 * يحقن ZakatStoreService عبر inject() ويقرأ الحالة مباشرة.
 * لا يحتاج أي @Input أو @Output — كل شيء يمر عبر الـ Store.
 */
@Component({
  selector: 'app-asset-workspace',
  standalone: true,
  imports: [DecimalPipe, FormsModule, PurificationFilterComponent, InventoryDepreciatorComponent],
  templateUrl: './asset-workspace.component.html',
  styleUrl: './asset-workspace.component.css'
})
export class AssetWorkspaceComponent {
  protected store = inject(ZakatStoreService);
  protected market = inject(MarketService);

  showAddMenu = signal(false);
  deletingId = signal<string | null>(null);

  handleDelete(id: string): void {
    this.deletingId.set(id);
    setTimeout(() => {
      this.store.removeBlock(id);
      this.deletingId.set(null);
    }, 300);
  }

  toggleAddMenu(): void {
    this.showAddMenu.update(v => !v);
  }

  closeAddMenu(): void {
    this.showAddMenu.set(false);
  }

  addAsset(config: AssetTypeConfig): void {
    this.store.addBlock({
      id: Math.random().toString(36).substring(2, 9),
      type: config.type,
      label: config.label,
      value: 0,
      currencyCode: 'EGP',
      icon: config.icon,
      color: config.color,
      bgColor: config.bgColor
    });
    this.closeAddMenu();
  }

  setCurrency(assetId: string, code: string): void {
    const rates = this.market.rates();
    let rate = 1;
    
    if (code !== 'EGP') {
      rate = (rates as any)[code] || 1;
    }

    this.store.updateBlock(assetId, { 
      currencyCode: code as 'EGP' | 'USD' | 'EUR' | 'SAR', 
      exchangeRate: rate 
    });
  }
}
