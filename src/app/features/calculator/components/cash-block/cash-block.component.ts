import { Component, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ZakatStoreService } from '../../../../core/services/zakat-store.service';
import { AssetBlock } from '../../../../core/models/zakat.models';
import { LucideAngularModule, Banknote, DollarSign, Wallet } from 'lucide-angular';

@Component({
  selector: 'app-cash-block',
  standalone: true,
  imports: [CommonModule, FormsModule, LucideAngularModule],
  template: `
    <div class="asset-card p-6 relative group overflow-hidden">
      <!-- Decoration -->
      <div class="absolute -right-12 -bottom-12 w-48 h-48 bg-emerald-50 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
      
      <div class="relative z-10 flex flex-col md:flex-row gap-6 items-start">
        <!-- Icon & Label Section -->
        <div class="flex items-center gap-4 min-w-[200px]">
          <div class="asset-icon bg-emerald-100 text-emerald-700 p-4 rounded-2xl shadow-inner">
            <lucide-angular [name]="CashIcon" class="w-7 h-7" />
          </div>
          <div>
            <h3 class="font-bold text-gray-900 text-lg">السيولة النقدية</h3>
            <p class="text-xs font-medium text-emerald-600">كاش، بنوك، محافظ</p>
          </div>
        </div>

        <!-- Input Section -->
        <div class="flex-grow w-full space-y-4">
          <div class="relative">
            <input 
              type="number" 
              [ngModel]="block.value"
              (ngModelChange)="onValueChange($event)"
              placeholder="0.00"
              class="asset-input w-full pl-20"
            />
            <div class="absolute inset-y-0 left-4 flex items-center pointer-events-none">
              <span class="text-gray-400 font-bold border-l border-gray-100 pr-3 mr-3">ج.م</span>
              <lucide-angular [name]="WalletIcon" class="w-5 h-5 text-gray-300" />
            </div>
          </div>
          
          <div class="flex items-center gap-4">
            <button class="text-xs font-bold text-gray-400 hover:text-emerald-600 flex items-center gap-1 transition-colors">
              <lucide-angular [name]="DollarIcon" class="w-3.5 h-3.5" />
              تغيير العملة
            </button>
            <div class="h-1 w-1 bg-gray-200 rounded-full"></div>
            <p class="text-[10px] text-gray-400">آخر تحديث للسعر: اليوم 12:00 م</p>
          </div>
        </div>
      </div>

    </div>
  `,
  styles: [`
    :host { display: block; }
  `]
})
export class CashBlockComponent {
  private store = inject(ZakatStoreService);

  @Input() block!: AssetBlock;

  readonly CashIcon = Banknote;
  readonly WalletIcon = Wallet;
  readonly DollarIcon = DollarSign;

  onValueChange(newValue: number): void {
    if (this.block?.id) {
       this.store.updateBlock(this.block.id, { value: newValue });
    }
  }
}
