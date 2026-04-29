import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FaqSectionComponent } from '../landing/components/faq/faq-section.component';

@Component({
  selector: 'app-pricing-page',
  standalone: true,
  imports: [CommonModule, FaqSectionComponent],
  template: `
    <div class="min-h-screen bg-slate-50 pt-32 pb-24 px-6 font-cairo" dir="rtl">
      <div class="max-w-7xl mx-auto">
        
        <!-- Hero Header -->
        <div class="text-center space-y-8 mb-20">
          <div class="inline-flex items-center gap-2 px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full text-xs font-black uppercase tracking-widest">
            خطط اشتراك مرنة لكل الاحتياجات
          </div>
          <h1 class="text-4xl md:text-6xl font-black text-slate-900 leading-tight">
            استثمر في <span class="text-emerald-600">راحة بالك</span> <br class="hidden md:block"> وامتثالك المالي للدين
          </h1>
          <p class="text-slate-500 text-lg max-w-2xl mx-auto font-medium">
            سواء كنت فرداً يؤدي فريضته السنوية أو شركة تدير استثمارات كبرى، نِصاب توفر لك الأدوات والتقارير المعتمدة التي تحتاجها.
          </p>

          <!-- Billing Toggle -->
          <div class="flex items-center justify-center gap-4 pt-6">
            <span class="text-sm font-bold" [class.text-slate-900]="cycle() === 'monthly'" [class.text-slate-400]="cycle() !== 'monthly'">شهري</span>
            <button 
              (click)="toggle() "
              class="w-16 h-8 bg-slate-200 rounded-full p-1 relative transition-colors duration-300 ease-in-out"
              [class.bg-emerald-500]="cycle() === 'annual'"
            >
              <div 
                class="w-6 h-6 bg-white rounded-full shadow-md transition-transform duration-300"
                [class.translate-x-[-32px]]="cycle() === 'annual'"
              ></div>
            </button>
            <span class="text-sm font-bold" [class.text-slate-900]="cycle() === 'annual'" [class.text-slate-400]="cycle() !== 'annual'">سنوي</span>
            <div class="px-3 py-1 bg-amber-100 text-amber-700 text-[10px] font-black rounded-lg animate-bounce">وّفر 20%</div>
          </div>
        </div>

        <!-- Pricing Cards -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto items-stretch">
          
          <!-- Free Tier: الأفراد -->
          <div class="bg-white border-2 border-slate-100 rounded-[3rem] p-10 flex flex-col group hover:border-emerald-100 hover:shadow-2xl transition-all duration-500">
            <div class="space-y-6 flex-1">
              <div class="space-y-2">
                <h3 class="text-2xl font-black text-slate-900">الأساسيات للأفراد</h3>
                <p class="text-slate-400 text-sm font-medium">لحساب زكاتك السنوية الشخصية بسهولة.</p>
              </div>

              <div class="flex items-baseline gap-1">
                <span class="text-5xl font-black text-slate-900">مجانًا</span>
                <span class="text-slate-400 font-bold text-sm">للأبد</span>
              </div>

              <div class="space-y-4 pt-6">
                @for (feat of freeFeatures; track feat) {
                  <div class="flex items-center gap-3 text-slate-600 font-bold text-sm">
                    <div class="w-5 h-5 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center shrink-0">
                      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>
                    </div>
                    {{ feat }}
                  </div>
                }
              </div>
            </div>

            <button class="mt-12 w-full py-5 border-2 border-slate-200 text-slate-700 rounded-2xl font-black text-lg hover:bg-slate-50 transition-all active:scale-95">
              ابدأ الحساب الآن
            </button>
          </div>

          <!-- Pro Tier: الشركات -->
          <div class="bg-slate-900 rounded-[3.5rem] p-10 flex flex-col relative transform scale-105 shadow-2xl shadow-emerald-950/40 border-4 border-emerald-500/20 group overflow-hidden">
            <!-- Glow Effect -->
            <div class="absolute -right-20 -top-20 w-64 h-64 bg-emerald-500/20 rounded-full blur-[100px] pointer-events-none"></div>
            
            <div class="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-emerald-500 text-white px-6 py-1.5 rounded-full text-xs font-black uppercase tracking-widest shadow-lg shadow-emerald-500/50 z-20">
              الأكثر طلباً للشركات
            </div>

            <div class="space-y-6 flex-1 relative z-10">
              <div class="space-y-2">
                <h3 class="text-2xl font-black text-white">نِصاب <span class="text-emerald-400 italic">Pro</span></h3>
                <p class="text-slate-400 text-sm font-medium">الأدوات الاحترافية لإدارة زكاة المؤسسات والشركات.</p>
              </div>

              <div class="flex items-baseline gap-1 animate-fade-in">
                <div class="flex flex-col">
                  <span class="text-5xl font-black text-white tabular-nums">{{ currentPrice() | number }}</span>
                </div>
                <div class="flex flex-col">
                   <span class="text-slate-400 font-bold text-sm">ج.م / {{ cycle() === 'monthly' ? 'شهر' : 'سنة' }}</span>
                </div>
              </div>

              <div class="space-y-4 pt-6">
                @for (feat of proFeatures; track feat) {
                  <div class="flex items-center gap-3 text-slate-200 font-bold text-sm">
                    <div class="w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center shrink-0">
                      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" class="text-white"><path d="M20 6L9 17l-5-5"/></svg>
                    </div>
                    {{ feat }}
                  </div>
                }
                @for (feat of proExcluded; track feat) {
                   <div class="flex items-center gap-3 text-slate-500 font-bold text-sm opacity-50">
                    <div class="w-5 h-5 rounded-full bg-slate-800 flex items-center justify-center shrink-0">
                      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" class="text-slate-600"><path d="M18 6L6 18M6 6l12 12"/></svg>
                    </div>
                    {{ feat }}
                  </div>
                }
              </div>
            </div>

            <button class="mt-12 w-full py-5 bg-emerald-500 text-white rounded-2xl font-black text-lg shadow-lg shadow-emerald-500/25 hover:bg-emerald-400 transition-all active:scale-95 relative z-10">
              ابدأ الفترة التجريبية (14 يوم)
            </button>
          </div>

        </div>

        <!-- FAQ Integration for Trust -->
        <div class="mt-32">
          <app-faq-section />
        </div>

      </div>
    </div>
  `,
  styles: [`
    :host { display: block; }
    .animate-fade-in { animation: fadeIn 0.3s ease-out; }
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(-5px); }
      to { opacity: 1; transform: translateY(0); }
    }
  `]
})
export class PricingPageComponent {
  readonly cycle = signal<'monthly' | 'annual'>('annual');

  readonly freeFeatures = [
    'ربط لحظي بأسعار الذهب والفضة',
    'حساب زكاة المال وعروض التجارة',
    'تقارير ملخصة للشاشة فقط',
    'خصوصية محلية (Zero-Knowledge)',
    'دعم فني عبر البريد'
  ];

  readonly proFeatures = [
    'جميع مميزات الخطة المجانية',
    'إصدار تقارير PDF رسمية للمراجعين',
    'نظام "بينتو" للتحكم بالشركات',
    'مساحات عمل متعددة (Multi-Workspace)',
    'دعوة الفريق (Multiplayer) للتعاون',
    'تتبع الربط المحاسبي (ERP Mock)',
    'دعم فني عبر واتساب (24/7)'
  ];

  readonly proExcluded: string[] = [];

  readonly currentPrice = computed(() => {
    return this.cycle() === 'monthly' ? 150 : 1500;
  });

  toggle() {
    this.cycle.set(this.cycle() === 'monthly' ? 'annual' : 'monthly');
  }
}
