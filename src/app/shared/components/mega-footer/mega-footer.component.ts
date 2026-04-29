import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-mega-footer',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <footer class="bg-slate-950 text-slate-300 pt-20 pb-8 px-6 overflow-hidden" dir="rtl">
      <!-- Decor Logic (Subtle backdrop text) -->
      <div class="absolute right-0 top-0 text-[20vw] font-black text-white/[0.02] select-none pointer-events-none -translate-y-1/2 translate-x-1/4">
        نِصاب
      </div>

      <div class="max-w-7xl mx-auto relative z-10">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-16">
          
          <!-- Col 1 & 2: Brand Purpose -->
          <div class="lg:col-span-2 space-y-8">
            <div class="flex items-center gap-3 group">
              <div class="w-12 h-12 bg-emerald-500 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/20 group-hover:rotate-12 transition-transform duration-500">
                <span class="text-white text-2xl font-black italic">ن</span>
              </div>
              <span class="text-2xl font-black text-white tracking-tight">نِصاب <span class="text-emerald-500 text-sm font-bold ml-1 uppercase">SaaS</span></span>
            </div>
            
            <p class="text-slate-400 leading-relaxed text-lg max-w-sm">
              المنصة الأولى الموثوقة لحساب الزكاة اللحظي للأفراد والشركات. ندمج التكنولوجيا المالية الحديثة مع الفقه الأصيل لضمان أدائك لفريضتك بذكاء ويقين.
            </p>

            <div class="flex items-center gap-4">
              <a href="#" class="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-emerald-600 hover:border-emerald-500 transition-all">
                <i class="fab fa-x-twitter text-sm"></i>
              </a>
              <a href="#" class="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-emerald-600 hover:border-emerald-500 transition-all">
                <i class="fab fa-linkedin-in text-sm"></i>
              </a>
              <a href="#" class="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-emerald-600 hover:border-emerald-500 transition-all">
                <i class="fab fa-github text-sm"></i>
              </a>
            </div>
          </div>

          <!-- Col 3: Product -->
          <div>
            <h4 class="text-white font-bold mb-6 text-lg">المنتج</h4>
            <ul class="space-y-4 text-sm font-medium">
              <li><a routerLink="/zakat-calculator" class="hover:text-emerald-400 transition-colors">الحاسبة الذكية</a></li>
              <li><a routerLink="/pricing" class="hover:text-emerald-400 transition-colors">أسعار الشركات</a></li>
              <li><a href="#" class="hover:text-emerald-400 transition-colors">المميزات</a></li>
              <li><a href="#" class="hover:text-emerald-400 transition-colors">التحديثات</a></li>
            </ul>
          </div>

          <!-- Col 4: Resources -->
          <div>
            <h4 class="text-white font-bold mb-6 text-lg">الموارد</h4>
            <ul class="space-y-4 text-sm font-medium">
              <li><a routerLink="/academy" class="hover:text-emerald-400 transition-colors">الأكاديمية الشرعية</a></li>
              <li><a href="#" class="hover:text-emerald-400 transition-colors">الأسئلة الشائعة</a></li>
              <li><a href="#" class="hover:text-emerald-400 transition-colors">مركز المساعدة</a></li>
              <li><a href="#" class="hover:text-emerald-400 transition-colors">دليل الاستخدام</a></li>
            </ul>
          </div>

          <!-- Col 5: Legal -->
          <div>
            <h4 class="text-white font-bold mb-6 text-lg">قانوني</h4>
            <ul class="space-y-4 text-sm font-medium">
              <li><a href="#" class="hover:text-emerald-400 transition-colors">شروط الاستخدام</a></li>
              <li><a href="#" class="hover:text-emerald-400 transition-colors">سياسة الخصوصية</a></li>
              <li><a href="#" class="hover:text-emerald-400 transition-colors">ملفات الارتباط</a></li>
            </ul>
          </div>

        </div>

        <!-- Bottom Bar -->
        <div class="mt-20 pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500 font-bold uppercase tracking-widest">
          <p>© 2026 نِصاب. جميع الحقوق محفوظة.</p>
          <div class="flex items-center gap-2 group cursor-default">
            صنع بكل 
            <span class="text-red-500 animate-pulse group-hover:scale-125 transition-transform duration-300">❤️</span> 
            في مصر والعالم العربي
          </div>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    :host { display: block; position: relative; }
    @keyframes fade-in {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }
  `]
})
export class MegaFooterComponent {}
