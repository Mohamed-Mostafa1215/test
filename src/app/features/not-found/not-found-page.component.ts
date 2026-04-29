import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found-page',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="flex flex-col items-center justify-center min-h-[70vh] px-4 text-center" dir="rtl">
      <div class="w-24 h-24 rounded-[2rem] emerald-gradient flex items-center justify-center mb-8 shadow-xl shadow-emerald-200/40">
        <span class="text-5xl text-white font-black">٤٠٤</span>
      </div>
      <h1 class="text-4xl font-black text-gray-800 mb-3 tracking-tight">الصفحة غير موجودة</h1>
      <p class="text-gray-500 text-lg mb-8 max-w-md leading-relaxed font-medium">
        عذرًا، لم نتمكن من العثور على الصفحة المطلوبة. ربما تم نقلها أو حذفها.
      </p>
      <div class="flex items-center gap-4 flex-wrap justify-center">
        <a routerLink="/zakat-calculator" class="btn-primary flex items-center gap-2 text-base">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
          <span>حاسبة الزكاة</span>
        </a>
        <a routerLink="/academy" class="btn-secondary flex items-center gap-2 text-base">
          الأكاديمية
        </a>
      </div>
    </div>
  `,
  styles: [`:host { display: block; }`]
})
export class NotFoundPageComponent {}
