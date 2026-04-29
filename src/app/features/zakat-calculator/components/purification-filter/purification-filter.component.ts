import { Component, Input, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ZakatStoreService } from '../../../../core/services/zakat-store.service';
import { LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'app-purification-filter',
  standalone: true,
  imports: [CommonModule, FormsModule, LucideAngularModule],
  templateUrl: './purification-filter.component.html',
  styleUrl: './purification-filter.component.css'
})
export class PurificationFilterComponent {
  @Input({ required: true }) assetId!: string;
  
  protected store = inject(ZakatStoreService);
  
  // Local toggle state
  isExpanded = signal(false);

  toggle(): void {
    this.isExpanded.update(v => !v);
  }

  updateAmount(amount: number): void {
    this.store.updateBlock(this.assetId, { purificationAmount: amount });
  }

  get asset() {
    return this.store.blocks().find(b => b.id === this.assetId);
  }
}
