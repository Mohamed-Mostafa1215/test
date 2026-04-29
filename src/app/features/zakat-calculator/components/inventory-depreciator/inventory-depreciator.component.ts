import { Component, Input, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ZakatStoreService } from '../../../../core/services/zakat-store.service';
import { LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'app-inventory-depreciator',
  standalone: true,
  imports: [CommonModule, FormsModule, LucideAngularModule],
  templateUrl: './inventory-depreciator.component.html',
  styleUrl: './inventory-depreciator.component.css'
})
export class InventoryDepreciatorComponent {
  @Input({ required: true }) assetId!: string;
  
  protected store = inject(ZakatStoreService);
  
  isEnabled = signal(false);

  toggle(enabled: boolean): void {
    this.isEnabled.set(enabled);
    if (!enabled) {
      this.store.updateBlock(this.assetId, { depreciationRate: 0 });
    }
  }

  updateRate(rate: number): void {
    this.store.updateBlock(this.assetId, { depreciationRate: rate });
  }

  get asset() {
    return this.store.blocks().find(b => b.id === this.assetId);
  }
}
