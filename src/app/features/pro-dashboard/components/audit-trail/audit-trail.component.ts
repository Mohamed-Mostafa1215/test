import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ZakatStoreService } from '../../../../core/services/zakat-store.service';
import { LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'app-audit-trail',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './audit-trail.component.html',
  styleUrl: './audit-trail.component.css'
})
export class AuditTrailComponent {
  protected store = inject(ZakatStoreService);

  formatDiff(entry: any): string {
    if (entry.actionType === 'CREATE') return 'تمت إضافة أصل جديد';
    if (entry.actionType === 'DELETE') return 'تم حذف أصل';
    
    // For UPDATE, show detail if possible
    const field = entry.fieldName.split(':').pop();
    if (field === 'value') return 'تعديل قيمة المبلغ';
    if (field === 'currencyCode') return 'تغيير العملة';
    if (field === 'purificationAmount') return 'تعديل مبلغ التطهير';
    if (field === 'depreciationRate') return 'تعديل نسبة الإهلاك';
    
    return 'تحديث البيانات';
  }

  getIcon(type: string): string {
    switch (type) {
      case 'CREATE': return 'plus-circle';
      case 'UPDATE': return 'edit-3';
      case 'DELETE': return 'trash-2';
      default: return 'history';
    }
  }

  getColor(type: string): string {
    switch (type) {
      case 'CREATE': return 'text-emerald-500';
      case 'UPDATE': return 'text-blue-500';
      case 'DELETE': return 'text-rose-500';
      default: return 'text-gray-500';
    }
  }
}
