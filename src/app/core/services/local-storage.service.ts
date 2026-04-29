import { Injectable, inject, effect, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { ZakatStoreService } from './zakat-store.service';
import { EncryptionService } from './encryption.service';

/**
 * 💾 LocalStorageService — خدمة الحفظ التلقائي المشفر
 *
 * تستخدم EncryptionService لتشفير بيانات المستخدم قبل حفظها في المتصفح.
 * تضمن الخصوصية الكاملة (Zero-Knowledge) بحيث لا يمكن قراءة الأرقام المالية من الـ LocalStorage مباشرة.
 */

const STORAGE_KEY = 'nisab_vault_v1';

@Injectable({ providedIn: 'root' })
export class LocalStorageService {
  private store = inject(ZakatStoreService);
  private encryption = inject(EncryptionService);
  private platformId = inject(PLATFORM_ID);

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      this.init();

      // 2) مراقبة التغييرات والحفظ الدوري المشفر
      // Registered in constructor for proper injection context
      effect(() => {
        const state = {
          blocks: this.store.blocks(),
          plan: this.store.plan(),
        };
        this.saveState(state);
      });
    }
  }

  private async init() {
    if (!isPlatformBrowser(this.platformId)) return;
    // 1) استعادة الحالة المحفوظة وتفكيك التشفير
    await this.loadSavedState();
  }

  private async saveState(state: any) {
    try {
      const encrypted = await this.encryption.encrypt(JSON.stringify(state));
      localStorage.setItem(STORAGE_KEY, encrypted);
    } catch (e) {
      console.error('[نِصاب] فشل في تشفير وحفظ البيانات:', e);
    }
  }

  private async loadSavedState(): Promise<void> {
    try {
      const encrypted = localStorage.getItem(STORAGE_KEY);
      if (!encrypted) return;

      const decrypted = await this.encryption.decrypt(encrypted);
      const state = JSON.parse(decrypted);

      if (Array.isArray(state.blocks)) {
        this.store.loadBlocks(state.blocks);
      }
      if (state.plan) {
        this.store.plan.set(state.plan);
      }
    } catch (e) {
      console.warn('[نِصاب] لم يتم العثور على بيانات سابقة أو مفتاح التشفير تغير.');
    }
  }

  clearSavedState(): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem(STORAGE_KEY);
      window.location.reload();
    }
  }
}
