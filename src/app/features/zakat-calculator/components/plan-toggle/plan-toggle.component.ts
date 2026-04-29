import { Component, inject } from '@angular/core';
import { ZakatStoreService } from '../../../../core/services/zakat-store.service';

/**
 * 🎛️ PlanToggleComponent — تبديل خطة أفراد / شركات
 *
 * يحقن ZakatStoreService مباشرة عبر inject() — لا يحتاج Input/Output.
 */
@Component({
  selector: 'app-plan-toggle',
  standalone: true,
  template: `
    <div class="flex items-center bg-white rounded-2xl p-1 border border-gray-200 shadow-sm gap-1">
      <button
        (click)="store.plan.set('individual')"
        class="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all duration-200"
        [style.backgroundColor]="store.plan() === 'individual' ? '#064e3b' : ''"
        [style.color]="store.plan() === 'individual' ? 'white' : '#6b7280'"
      >
        <span>👤</span>
        <span>أفراد</span>
        <span class="text-xs px-1.5 py-0.5 rounded-full font-bold"
          [style.backgroundColor]="store.plan() === 'individual' ? 'rgba(255,255,255,0.2)' : '#d1fae5'"
          [style.color]="store.plan() === 'individual' ? 'white' : '#064e3b'"
        >مجاني</span>
      </button>
      <button
        (click)="store.showUpgrade.set(true)"
        class="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all duration-200"
        [style.background]="store.plan() === 'business' ? 'linear-gradient(135deg, #d4af37, #b8960c)' : ''"
        [style.color]="store.plan() === 'business' ? 'white' : '#6b7280'"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" [style.color]="store.plan() === 'business' ? 'white' : '#d97706'"><path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7zm3 16h14"/></svg>
        <span>شركات</span>
        <span class="text-xs px-1.5 py-0.5 rounded-full font-bold"
          [style.backgroundColor]="store.plan() === 'business' ? 'rgba(255,255,255,0.2)' : '#fef3c7'"
          [style.color]="store.plan() === 'business' ? 'white' : '#b45309'"
        >PRO</span>
      </button>
    </div>
  `,
  styles: [`:host { display: block; }`]
})
export class PlanToggleComponent {
  protected store = inject(ZakatStoreService);
}
