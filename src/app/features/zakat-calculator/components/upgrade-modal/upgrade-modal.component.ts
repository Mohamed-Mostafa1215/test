import { Component, inject } from '@angular/core';
import { ZakatStoreService } from '../../../../core/services/zakat-store.service';

/**
 * ⚡ UpgradeModalComponent — نافذة الترقية لخطة الشركات (PRO)
 *
 * يحقن ZakatStoreService عبر inject() ويتحكم في الإخفاء عبر store.showUpgrade.
 */
@Component({
  selector: 'app-upgrade-modal',
  standalone: true,
  template: `
    <div class="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div class="absolute inset-0 bg-[#064e3b]/20 backdrop-blur-md" (click)="store.showUpgrade.set(false)"></div>
      <div class="relative bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden animate-scale-in">
        <div class="gold-shimmer h-2 w-full"></div>
        <div class="p-8 text-center flex flex-col gap-6">
          <div>
            <div class="w-16 h-16 rounded-2xl bg-amber-50 flex items-center justify-center mx-auto mb-4 border border-amber-100">
              <span class="text-3xl text-amber-600">👑</span>
            </div>
            <h2 class="text-2xl font-black text-gray-800 mb-2">نسخة الشركات (PRO)</h2>
            <p class="text-sm text-gray-500 leading-relaxed font-medium">
              افتح مميزات الحساب المتقدم للبضائع، الأسهم، العقارات الاستثمارية، وتصدير التقارير المفصلة لشركتك
            </p>
          </div>

          <div class="bg-gray-50 rounded-2xl p-4 flex flex-col gap-3">
            <div class="flex items-center gap-3 text-right">
              <span class="text-emerald-500 font-bold">✓</span>
              <span class="text-xs font-bold text-gray-700">حساب زكاة عروض التجارة المخزنية</span>
            </div>
            <div class="flex items-center gap-3 text-right">
              <span class="text-emerald-500 font-bold">✓</span>
              <span class="text-xs font-bold text-gray-700">تعدد الشركاء وحصص المساهمين</span>
            </div>
            <div class="flex items-center gap-3 text-right">
              <span class="text-emerald-500 font-bold">✓</span>
              <span class="text-xs font-bold text-gray-700">دعم فني شرعي متخصص</span>
            </div>
          </div>

          <div class="flex flex-col gap-3">
            <button 
              (click)="upgradeToBusiness()"
              class="btn-gold py-4 text-base shadow-lg shadow-amber-200"
            >
              اشترك الآن — 1,500 ج.م / سنويًا
            </button>
            <button
              (click)="store.showUpgrade.set(false)"
              class="text-sm font-bold text-gray-400 hover:text-gray-600 transition-colors py-2"
            >
              ربما لاحقًا
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`:host { display: block; }`]
})
export class UpgradeModalComponent {
  protected store = inject(ZakatStoreService);

  upgradeToBusiness() {
    this.store.plan.set('business');
    this.store.showUpgrade.set(false);
  }
}
