import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LocalStorageService } from '../../../core/services/local-storage.service';
import { GlobalHeaderComponent } from '../../components/global-header/global-header.component';
import { SaveProgressModalComponent } from '../../../features/auth/components/save-progress-modal/save-progress-modal.component';
import { ZakatStoreService } from '../../../core/services/zakat-store.service';
import { MegaFooterComponent } from '../../components/mega-footer/mega-footer.component';

/**
 * 🧱 NisabLayoutComponent — الهيكل العام للتطبيق
 *
 * يحتوي على الهيدر + router-outlet.
 * يحقن LocalStorageService لضمان تفعيل الحفظ التلقائي (effect).
 */
@Component({
  selector: 'app-nisab-layout',
  standalone: true,
  imports: [RouterOutlet, GlobalHeaderComponent, SaveProgressModalComponent, MegaFooterComponent],
  template: `
    <div class="min-h-screen bg-gray-50 font-cairo" dir="rtl">
      <app-global-header />
      <main>
        <router-outlet />
      </main>

      <app-mega-footer />

      <!-- 🚀 PLG Save Progress Modal (Triggered by showUpgrade) -->
      @defer (when store.showUpgrade()) {
        @if (store.showUpgrade()) {
          <app-save-progress-modal />
        }
      }
    </div>
  `,
  styles: [`:host { display: block; }`]
})
export class NisabLayoutComponent {
  protected store = inject(ZakatStoreService);
  private localStorage = inject(LocalStorageService);
}
