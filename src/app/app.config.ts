import { ApplicationConfig, provideBrowserGlobalErrorListeners, LOCALE_ID, ErrorHandler } from '@angular/core';
import { GlobalErrorHandler } from './core/config/app-config.service';
import { provideRouter, withInMemoryScrolling, withComponentInputBinding } from '@angular/router';

import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { LucideAngularModule, Flower, Info, ChevronUp, ChevronDown, Check, AlertCircle, PlusCircle, Edit3, Trash2, History } from 'lucide-angular';
import { importProvidersFrom } from '@angular/core';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),

    { provide: LOCALE_ID, useValue: 'ar-EG' },

    provideRouter(
      routes,
      withInMemoryScrolling({
        scrollPositionRestoration: 'top',
        anchorScrolling: 'enabled',
      }),
      // 🔗 ربط مدخلات التوجيه بالمكونات — Route params → Component inputs تلقائياً
      withComponentInputBinding()
    ),

    provideClientHydration(withEventReplay()),
    provideHttpClient(withFetch()),
    importProvidersFrom(LucideAngularModule.pick({ Flower, Info, ChevronUp, ChevronDown, Check, AlertCircle, PlusCircle, Edit3, Trash2, History })),
    { provide: ErrorHandler, useClass: GlobalErrorHandler }
  ]
};
