import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { registerLocaleData } from '@angular/common';
import localeAr from '@angular/common/locales/ar';

// تسجيل بيانات اللغة العربية للأرقام والتواريخ
registerLocaleData(localeAr, 'ar-EG');

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
