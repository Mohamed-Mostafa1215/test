import { Injectable } from '@angular/core';

/**
 * 📄 PDFReportService — خدمة إصدار التقارير الرسمية
 *
 * يتم تحميل هذه الخدمة بنظام القرصنة (Lazy Loading) فقط عند طلب إصدار تقرير
 * لتقليل حجم الحزمة الأساسية (Initial Bundle Size).
 */
@Injectable({
  providedIn: 'root'
})
export class PDFReportService {
  
  /**
   * توليد تقرير زكاة رسمي بصيغة PDF
   */
  /**
   * توليد تقرير زكاة رسمي بصيغة PDF
   */
  async generateZakatReport(data: any): Promise<void> {
    console.log('[📄 PDF] Generating official report for:', data.companyName || 'Individual');
    
    const doc = new jsPDF();
    const now = new Date().toLocaleString('ar-EG');

    // Header logic (Premium Emerald Style)
    doc.setFontSize(24);
    doc.setTextColor(6, 95, 70); // Emerald-800
    doc.text('Nisab (نِصاب)', 105, 25, { align: 'center' });
    
    doc.setFontSize(10);
    doc.setTextColor(100, 116, 139); // Slate-500
    doc.text(`Official Zakat Compliance Report`, 105, 33, { align: 'center' });
    doc.text(`Date: ${now}`, 105, 38, { align: 'center' });

    // Client Info
    doc.setFillColor(248, 250, 252); // Slate-50
    doc.rect(20, 45, 170, 25, 'F');
    doc.setFontSize(12);
    doc.setTextColor(30, 41, 59); // Slate-800
    doc.text(`Entity: ${data.companyName || 'Individual Calculation'}`, 25, 55);
    doc.text(`Currency: EGP (Egyptian Pound)`, 25, 62);

    // Summary Section
    doc.setFillColor(240, 253, 244); // Emerald-50
    doc.rect(20, 75, 170, 35, 'F');
    
    doc.setFontSize(14);
    doc.setTextColor(6, 95, 70);
    doc.text('Total Zakat Due (الزكاة المستحقة)', 30, 90);
    
    doc.setFontSize(22);
    doc.text(`${(data.zakatDueEGP || 0).toLocaleString()} EGP`, 180, 95, { align: 'right' });

    // Details Table
    let y = 125;
    doc.setFontSize(14);
    doc.setTextColor(30, 41, 59);
    doc.text('Calculation Breakdown', 20, y);
    y += 10;

    doc.setFontSize(10);
    doc.line(20, y, 190, y);
    y += 8;
    
    doc.text('Asset/Category', 25, y);
    doc.text('Valuation', 110, y);
    doc.text('Zakat (2.5%)', 180, y, { align: 'right' });
    
    y += 4;
    doc.line(20, y, 190, y);
    y += 12;

    // Items
    const items = [
      { label: 'Inventory (المخزون)', val: data.totalInventoryValue || data.totalValue || 0, zakat: (data.totalInventoryValue || data.totalValue || 0) * 0.025 },
      { label: 'Cash & Liquidity (السيولة)', val: data.cashInHandEGP || 0, zakat: (data.cashInHandEGP || 0) * 0.025 },
      { label: 'Receivables (الديون المرجوة)', val: data.receivablesEGP || 0, zakat: (data.receivablesEGP || 0) * 0.025 }
    ];

    items.forEach(item => {
        doc.setTextColor(71, 85, 105);
        doc.text(item.label, 25, y);
        doc.text(item.val.toLocaleString(), 110, y);
        doc.text(item.zakat.toLocaleString(), 180, y, { align: 'right' });
        y += 10;
    });

    // Liabilities
    if (data.payableDebtsEGP) {
        doc.setTextColor(225, 29, 72); // Rose-600
        doc.text(`Liabilities (Deduction): -${data.payableDebtsEGP.toLocaleString()}`, 25, y);
        y += 10;
    }

    // Disclaimer
    doc.setFontSize(8);
    doc.setTextColor(148, 163, 184);
    doc.text('This report is generated for advisory purposes based on sharia logic (2.5% lunar year).', 105, 280, { align: 'center' });
    doc.text('Nisab Dashboard | Intelligent Zakat Platform', 105, 285, { align: 'center' });

    doc.save(`Nisab_Zakat_Report_${new Date().getTime()}.pdf`);
  }
}
import { jsPDF } from 'jspdf';
