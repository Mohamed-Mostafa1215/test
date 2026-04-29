import { Component, inject } from '@angular/core';
import { ZakatStoreService } from '../../../../core/services/zakat-store.service';
import { AssetWorkspaceComponent } from '../../components/asset-workspace/asset-workspace.component';
import { KnowledgePanelComponent } from '../../components/knowledge-panel/knowledge-panel.component';
import { PlanToggleComponent } from '../../components/plan-toggle/plan-toggle.component';
import { PrivacyBadgeComponent } from '../../components/privacy-badge/privacy-badge.component';
import { ReportModalComponent } from '../../components/report-modal/report-modal.component';
import { UpgradeModalComponent } from '../../components/upgrade-modal/upgrade-modal.component';
import { CorporateWorkspaceComponent } from '../../../corporate/components/corporate-workspace/corporate-workspace.component';
import { AuditTrailComponent } from '../../../pro-dashboard/components/audit-trail/audit-trail.component';
import { CommonModule } from '@angular/common';

/**
 * 🏠 CalculatorPageComponent — صفحة الحاسبة الرئيسية
 *
 * تحقن ZakatStoreService عبر inject() دون تمرير بيانات للمكونات الفرعية.
 * تستخدم @defer لتحميل المودالز فقط عند الحاجة (Lazy Loading on Template Level).
 */
@Component({
  selector: 'app-calculator-page',
  standalone: true,
  imports: [
    AssetWorkspaceComponent,
    KnowledgePanelComponent,
    PlanToggleComponent,
    PrivacyBadgeComponent,
    ReportModalComponent,
    UpgradeModalComponent,
    CorporateWorkspaceComponent,
    AuditTrailComponent,
    CommonModule
  ],
  templateUrl: './calculator-page.component.html',
  styleUrl: './calculator-page.component.css'
})
export class CalculatorPageComponent {
  protected store = inject(ZakatStoreService);
}
