import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CorporateCalculationsService } from '../../services/corporate-calc.service';
import { PDFReportService } from '../../services/pdf-report.service';
import { ZakatStoreService } from '../../../../core/services/zakat-store.service';
import { AuthService } from '../../../../core/auth/auth.service';

/**
 * 🏢 CorporateWorkspaceComponent — لوحة تحكم زكاة الشركات
 */
@Component({
  selector: 'app-corporate-workspace',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="flex flex-col gap-6 animate-fade-in">
      <!-- 📊 Overview Cards -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div class="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm transition-all hover:shadow-md">
          <p class="text-xs font-bold text-gray-500 mb-1">قيمة المخزون</p>
          <p class="text-2xl font-black text-gray-900 tabular-nums">
             {{ corporate.totalInventoryValue() | number:'1.0-0' }}
             <span class="text-xs font-bold text-gray-400 mr-1">EGP</span>
          </p>
        </div>
        <div class="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm transition-all hover:shadow-md">
          <p class="text-xs font-bold text-gray-500 mb-1">السيولة والنقد</p>
          <p class="text-2xl font-black text-gray-900 tabular-nums">
             {{ corporate.workspace()?.cashInHandEGP ?? 0 | number:'1.0-0' }}
             <span class="text-xs font-bold text-gray-400 mr-1">EGP</span>
          </p>
        </div>
        <div class="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm transition-all hover:shadow-md">
          <p class="text-xs font-bold text-gray-500 mb-1">صافي الوعاء</p>
          <p class="text-2xl font-black text-emerald-600 tabular-nums">
             {{ corporate.calculatedNetBase() | number:'1.0-0' }}
             <span class="text-xs font-bold text-emerald-400 mr-1">EGP</span>
          </p>
        </div>
      </div>

      <!-- 📦 Trade Assets Table -->
      <div class="bg-white rounded-[2.5rem] border border-gray-100 shadow-card overflow-hidden">
        <div class="px-8 py-6 border-b border-gray-50 flex items-center justify-between">
          <div>
            <h3 class="font-black text-gray-800 text-lg">عروض التجارة</h3>
            <p class="text-xs text-gray-400 font-medium mt-1">المخزون السلعي المعد للبيع</p>
          </div>
          <button 
            (click)="addDemoAsset()"
            class="px-4 py-2 bg-emerald-50 text-emerald-700 rounded-2xl text-xs font-bold hover:bg-emerald-100 transition-colors"
          >
            + إضافة صنف تداول
          </button>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-right border-collapse">
            <thead>
              <tr class="bg-gray-50/50">
                <th class="px-8 py-4 text-xs font-black text-gray-400">الصنف</th>
                <th class="px-8 py-4 text-xs font-black text-gray-400">الكمية</th>
                <th class="px-8 py-4 text-xs font-black text-gray-400">سعر السوق</th>
                <th class="px-8 py-4 text-xs font-black text-gray-400">الإجمالي</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-50">
              @for (asset of corporate.tradeAssets(); track asset.id) {
                <tr class="hover:bg-gray-50/30 transition-colors">
                  <td class="px-8 py-5 font-bold text-gray-700 text-sm">{{ asset.name }}</td>
                  <td class="px-8 py-5 font-bold text-gray-500 text-sm tabular-nums">{{ asset.quantity }}</td>
                  <td class="px-8 py-5 font-bold text-gray-500 text-sm tabular-nums">{{ asset.unitPriceEGP | number }}</td>
                  <td class="px-8 py-5 font-black text-gray-800 text-sm tabular-nums">{{ asset.totalMarketValueEGP | number }}</td>
                </tr>
              } @empty {
                <tr>
                  <td colspan="4" class="px-8 py-12 text-center text-gray-400 font-medium text-sm">
                    لا توجد أصناف في مخزنك الحالي
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </div>

      <!-- 📉 Liabilities -->
      <div class="bg-gray-50 rounded-[2.5rem] p-8 border border-gray-200">
        <h3 class="font-black text-gray-800 text-lg mb-6">الخصومات والالتزامات</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="flex flex-col gap-2">
            <label class="text-xs font-black text-gray-500 mr-2">ديون تجارية للموردين</label>
            <input 
              type="number" 
              class="bg-white border-2 border-transparent focus:border-emerald-500 rounded-2xl px-5 py-4 text-sm font-bold shadow-sm transition-all outline-none"
              [value]="corporate.workspace()?.payableDebtsEGP"
              (input)="updateDebts($any($event.target).value)"
            >
          </div>
          <div class="flex flex-col gap-2">
             <label class="text-xs font-black text-gray-500 mr-2">نقدية في الخزينة</label>
             <input 
              type="number" 
              class="bg-white border-2 border-transparent focus:border-emerald-500 rounded-2xl px-5 py-4 text-sm font-bold shadow-sm transition-all outline-none"
              [value]="corporate.workspace()?.cashInHandEGP"
              (input)="updateCash($any($event.target).value)"
            >
          </div>
        </div>
      </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button 
            (click)="saveProgress()"
            class="py-5 bg-emerald-50 text-emerald-800 rounded-[2rem] font-black text-lg border-2 border-emerald-100 hover:bg-emerald-100 transition-all active:scale-95"
          >
            💾 حفظ مساحة العمل
          </button>
          <button 
            (click)="generateReport()"
            class="py-5 bg-gray-900 text-white rounded-[2rem] font-black text-lg shadow-xl shadow-gray-200 hover:bg-gray-800 transition-all active:scale-95"
          >
            📄 إصدار تقرير PDF
          </button>
        </div>
    </div>
  `,
  styles: [`:host { display: block; }`]
})
export class CorporateWorkspaceComponent {
  protected corporate = inject(CorporateCalculationsService);
  private pdf = inject(PDFReportService);
  protected store = inject(ZakatStoreService);
  private auth = inject(AuthService);

  constructor() {
    // Initialize workspace if null
    if (!this.corporate.workspace()) {
      this.corporate.workspace.set({
        id: '1',
        companyName: 'شركة النماء للتجارة',
        industry: 'retail',
        inventoryValueEGP: 0,
        cashInHandEGP: 250000,
        receivablesEGP: 75000,
        payableDebtsEGP: 120000,
        salariesReservedEGP: 0,
        netBaseEGP: 0,
        zakatDueEGP: 0,
        lastUpdated: new Date().toISOString()
      });
    }
  }

  addDemoAsset() {
    this.corporate.addTradeAsset({
      name: 'مخزون السلع الاستهلاكية',
      quantity: 500,
      unitPriceEGP: 120,
    });
  }

  updateDebts(val: string) {
    this.corporate.updateWorkspace({ payableDebtsEGP: Number(val) });
  }

  updateCash(val: string) {
    this.corporate.updateWorkspace({ cashInHandEGP: Number(val) });
  }

  saveProgress() {
    // 🚀 PLG Interception
    if (!this.auth.isAuthenticated()) {
      this.store.showUpgrade.set(true);
      return;
    }
    console.log('[💾] Saving progress for corporate user...');
  }

  async generateReport() {
    // 🚀 PLG Interception
    if (!this.auth.isAuthenticated()) {
      this.store.showUpgrade.set(true);
      return;
    }

    const data = {
      ...this.corporate.workspace(),
      totalInventoryValue: this.corporate.totalInventoryValue(),
      netBaseEGP: this.calculatedNetBase(), // Correct fallback logic in real app
      zakatDueEGP: this.corporate.calculatedZakatDue()
    };
    await this.pdf.generateZakatReport(data);
  }

  // To match types used in store
  private calculatedNetBase() {
      return this.corporate.calculatedNetBase();
  }
}
