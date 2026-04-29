import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ZakatStoreService } from '../../core/services/zakat-store.service';
import { CashBlockComponent } from './components/cash-block/cash-block.component';
import { LucideAngularModule, Calculator, Info, ShieldCheck, TrendingUp } from 'lucide-angular';

@Component({
  selector: 'app-calculator',
  standalone: true,
  imports: [CommonModule, CashBlockComponent, LucideAngularModule],
  template: `
    <div class="container mx-auto px-4 py-8 lg:py-12">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        <!-- ── Right Workspace (Asset Blocks) ─────────────────────────── -->
        <div class="lg:col-span-7 space-y-6">
          <div class="flex items-center justify-between mb-8">
            <h1 class="text-3xl font-black text-emerald-900 flex items-center gap-3">
              <lucide-angular [name]="CalculatorIcon" class="w-8 h-8 text-emerald-600" />
              مساحة العمل الزكوية
            </h1>
            <div class="badge-privacy">
              <lucide-angular [name]="ShieldIcon" class="w-4 h-4" />
              خصوصية مطلقة (محلي فقط)
            </div>
          </div>

          <!-- Blocks List -->
          @for (block of store.blocks(); track block.id) {
            @if (block.type === 'cash') {
              <app-cash-block [block]="block" />
            }
          }
          
          <!-- Add Block Buttons -->
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8">
            <button class="btn-secondary text-sm py-4 flex flex-col items-center gap-2 border-dashed border-2">
              <lucide-angular [name]="TrendingUpIcon" class="w-5 h-5 opacity-50" />
              عروض تجارة
            </button>
            <button class="btn-secondary text-sm py-4 flex flex-col items-center gap-2 border-dashed border-2">
              <lucide-angular [name]="InfoIcon" class="w-5 h-5 opacity-50" />
              أخرى
            </button>
          </div>
        </div>

        <!-- ── Left Smart Guide (Knowledge Panel) ─────────────────── -->
        <aside class="lg:col-span-5 sticky top-24">
          <div class="bg-white rounded-3xl border border-emerald-100 shadow-xl overflow-hidden">
            <div class="emerald-gradient p-8 text-white relative overflow-hidden">
              <div class="absolute -right-8 -top-8 w-32 h-32 bg-white/10 rounded-full blur-3xl"></div>
              <p class="text-emerald-100 text-sm font-bold mb-2 uppercase tracking-wider">إجمالي الزكاة المستحقة</p>
              <div class="flex items-baseline gap-3">
                <span class="text-5xl font-black tabular-nums">{{ store.grandTotal() | number:'1.2-2' }}</span>
                <span class="text-xl font-bold opacity-80">ج.م</span>
              </div>
            </div>

            <div class="p-8 space-y-6 knowledge-panel-bg">
               <div class="knowledge-quote">
                 <p class="text-[#064e3b] font-bold text-lg mb-2">عن الأموال النقدية:</p>
                 <p class="text-[#064e3b]/70 text-sm leading-relaxed">
                   تجب الزكاة في النقود إذا بلغت نصاباً (ما يعادل 85 جرام من الذهب عيار 24) وحال عليها الحول (عام هجري كامل).
                 </p>
               </div>
               
               <div class="space-y-4">
                 <div class="flex items-center gap-3 p-4 bg-white rounded-2xl border border-emerald-50 shadow-sm border-r-4 border-r-amber-400">
                    <div class="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center">
                      <lucide-angular [name]="InfoIcon" class="w-5 h-5 text-amber-600" />
                    </div>
                    <div>
                      <p class="text-xs font-black text-gray-500">سعر الذهب الحالي</p>
                      <p class="text-lg font-black text-emerald-900 tabular-nums">3,200 ج.م <span class="text-xs font-normal">/ جرام</span></p>
                    </div>
                 </div>

                 <div class="flex items-center gap-3 p-4 bg-white rounded-2xl border border-emerald-50 shadow-sm border-r-4 border-r-emerald-500">
                    <div class="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center">
                      <lucide-angular [name]="ShieldIcon" class="w-5 h-5 text-emerald-600" />
                    </div>
                    <div>
                      <p class="text-xs font-black text-gray-500">نصاب الزكاة الحالي</p>
                      <p class="text-lg font-black text-emerald-900 tabular-nums">272,000 ج.م</p>
                    </div>
                 </div>
               </div>

               <button class="w-full btn-gold py-5 text-lg shadow-lg">
                 جدولة نصاب وتنبيهات الحول 🔔
               </button>
            </div>
          </div>
        </aside>

      </div>
    </div>
  `,
  styles: [`
    :host { display: block; }
  `]
})
export class CalculatorComponent {
  protected store = inject(ZakatStoreService);

  readonly CalculatorIcon = Calculator;
  readonly InfoIcon = Info;
  readonly ShieldIcon = ShieldCheck;
  readonly TrendingUpIcon = TrendingUp;
}
