import { Component, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { ZakatStoreService } from '../../../../core/services/zakat-store.service';
import { PDFReportService } from '../../../corporate/services/pdf-report.service';
import { CommonModule, DecimalPipe } from '@angular/common';

/**
 * 📋 ReportModalComponent — نافذة تقرير الزكاة النهائي
 *
 * 📝 يستخدم Typed Reactive Forms لحقل البريد الإلكتروني —
 *    الزر يتفعل فقط عند إدخال بريد صحيح (Validators.email).
 */
@Component({
  selector: 'app-report-modal',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './report-modal.component.html',
  styleUrl: './report-modal.component.css'
})
export class ReportModalComponent {
  protected store = inject(ZakatStoreService);
  protected pdf = inject(PDFReportService);

  /** 📝 نموذج تفاعلي مكتوب بدقة (Strictly Typed Reactive Form) */
  reminderForm = new FormGroup({
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email]
    })
  });

  sending = signal(false);
  sent = signal(false);

  get emailControl() { return this.reminderForm.controls.email; }

  async handleSendReport(): Promise<void> {
    if (this.reminderForm.invalid) return;

    this.sending.set(true);
    // محاكاة إرسال
    await new Promise(r => setTimeout(r, 1800));
    this.sending.set(false);
    this.sent.set(true);
  }

  handleExportPDF(): void {
    this.pdf.generateZakatReport({
      blocks: this.store.blocks(),
      totalZakat: this.store.totalZakat(),
      auditLog: this.store.auditLog()
    });
  }
}
