import { Component, inject } from '@angular/core';
import { NisabLayoutComponent } from './shared/layouts/nisab-layout/nisab-layout.component';
import { LocalStorageService } from './core/services/local-storage.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NisabLayoutComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  /** يحقن الخدمة لضمان بدء عملية المراقبة والحفظ التلقائي */
  private storage = inject(LocalStorageService);
}
