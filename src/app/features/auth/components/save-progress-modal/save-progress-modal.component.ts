import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { AuthService } from '../../../../core/auth/auth.service';
import { ZakatStoreService } from '../../../../core/services/zakat-store.service';

/**
 * 🚀 SaveProgressModalComponent — مودال PLG "احفظ تقدمك"
 *
 * يظهر فقط عندما يحاول مستخدم غير مسجل الوصول لميزة PRO
 * (تقرير PDF أو حفظ مساحة العمل). يُنفذ استراتيجية Product-Led Growth.
 */
@Component({
  selector: 'app-save-progress-modal',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './save-progress-modal.component.html',
  styleUrl: './save-progress-modal.component.css'
})
export class SaveProgressModalComponent {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  protected store = inject(ZakatStoreService);

  readonly isLoading = signal(false);
  readonly errorMessage = signal<string | null>(null);

  readonly form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    companyName: [''],
    isB2B: [true]
  });

  close() {
    this.store.showUpgrade.set(false);
  }

  async onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.isLoading.set(true);
    this.errorMessage.set(null);

    // Simulate network latency for realistic UX
    await new Promise(resolve => setTimeout(resolve, 1200));

    const { email, isB2B } = this.form.value;
    this.auth.loginSimulation(email!, isB2B!);
    this.store.plan.set('business');

    this.isLoading.set(false);
    this.close();
  }

  /** Helper for template validation checks */
  hasError(field: string, error: string): boolean {
    const control = this.form.get(field);
    return !!(control?.hasError(error) && control?.touched);
  }
}
