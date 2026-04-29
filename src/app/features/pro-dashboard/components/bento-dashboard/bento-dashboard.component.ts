import { Component, inject, computed } from '@angular/core';
import { CommonModule, DecimalPipe } from '@angular/common';
import { ZakatStoreService } from '../../../../core/services/zakat-store.service';
import { MarketService } from '../../../../core/services/market.service';
import { CorporateCalculationsService } from '../../../corporate/services/corporate-calc.service';
import { PDFReportService } from '../../../corporate/services/pdf-report.service';
import { AuthService } from '../../../../core/auth/auth.service';

/**
 * 🧩 BentoDashboardComponent — لوحة تحكم Bento Box للشركات
 *
 * تعرض البيانات المالية في شبكة Bento Box عصرية ومبتكرة
 * مع دعم Multiplayer (دعوة محاسب) وتقارير PDF.
 */
@Component({
  selector: 'app-bento-dashboard',
  standalone: true,
  imports: [CommonModule, DecimalPipe],
  templateUrl: './bento-dashboard.component.html',
  styleUrl: './bento-dashboard.component.css'
})
export class BentoDashboardComponent {
  protected store = inject(ZakatStoreService);
  protected market = inject(MarketService);
  protected corporate = inject(CorporateCalculationsService);
  protected auth = inject(AuthService);
  private pdf = inject(PDFReportService);

  readonly companyName = computed(() =>
    this.corporate.workspace()?.companyName ?? 'شركة النماء للتجارة'
  );

  readonly goldPrice24k = computed(() =>
    this.market.goldPrices()?.['24'] ?? 0
  );

  readonly goldPrice21k = computed(() =>
    this.market.goldPrices()?.['21'] ?? 0
  );

  /** Block summary pills — compact display */
  readonly blockSummaries = computed(() =>
    this.store.blocks().map(b => ({
      id: b.id,
      icon: b.icon,
      label: b.label,
      value: b.valueEGP,
      color: b.color,
      bgColor: b.bgColor
    }))
  );

  /** Team members mock for multiplayer */
  readonly teamMembers = [
    { name: 'المالك', role: 'owner', avatar: '👤', color: '#064e3b', bgColor: '#ecfdf5' },
    { name: 'المحاسب', role: 'accountant', avatar: '🧑‍💼', color: '#d4af37', bgColor: '#fffbeb', invited: true },
  ];

  isGeneratingReport = false;

  async generateReport() {
    // 🚀 PLG Interception: If not logged in, show SaveProgressModal
    if (!this.auth.isAuthenticated()) {
      this.store.showUpgrade.set(true);
      return;
    }

    this.isGeneratingReport = true;
    const data = {
      companyName: this.companyName(),
      totalValue: this.store.totalValue(),
      totalZakat: this.store.finalZakat(),
      netBaseEGP: this.corporate.calculatedNetBase(),
      zakatDueEGP: this.corporate.calculatedZakatDue()
    };
    await this.pdf.generateZakatReport(data);
    this.isGeneratingReport = false;
  }
}
