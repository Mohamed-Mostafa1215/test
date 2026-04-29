import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-contact-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="min-h-screen bg-white pt-32 pb-24 px-6 font-cairo" dir="rtl">
      <div class="max-w-7xl mx-auto">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          
          <!-- Left Column: Info & Authority -->
          <div class="space-y-12">
            <div class="space-y-6">
              <h1 class="text-4xl md:text-6xl font-black text-slate-900 leading-[1.15]">
                نحن هنا <span class="text-emerald-500">لمساعدتك</span> على أداء فريضتك.
              </h1>
              <p class="text-slate-500 text-lg leading-relaxed max-w-lg font-medium">
                سواء كان لديك استفسار تقني، فقهي، أو ترغب في حلول مخصصة لمؤسستك أو شركتك، فريقنا مكرّس لخدمتك.
              </p>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div class="p-6 bg-slate-50 rounded-3xl border border-slate-100 hover:border-emerald-200 transition-colors">
                <div class="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-4">
                   <span class="text-2xl">📧</span>
                </div>
                <h4 class="font-bold text-slate-800 mb-2">الدعم الفني</h4>
                <p class="text-sm text-slate-500 font-bold">support&#64;nisab.sa</p>
              </div>

              <div class="p-6 bg-slate-50 rounded-3xl border border-slate-100 hover:border-emerald-200 transition-colors">
                <div class="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-4">
                   <span class="text-2xl">📱</span>
                </div>
                <h4 class="font-bold text-slate-800 mb-2">واتساب مباشر</h4>
                <p class="text-sm text-slate-500 font-bold">+966 50 000 0000</p>
              </div>
            </div>

            <!-- Enterprise Sales Highlight -->
            <div class="bg-emerald-950 p-8 rounded-[2.5rem] border border-emerald-900 shadow-2xl shadow-emerald-950/20 relative overflow-hidden group">
              <div class="absolute -right-10 -top-10 w-40 h-40 bg-emerald-500/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700"></div>
              
              <div class="relative z-10 flex flex-col md:flex-row items-center gap-6 text-center md:text-right">
                <div class="flex-1 space-y-3">
                  <h3 class="text-2xl font-black text-white">حلول مخصصة للشركات</h3>
                  <p class="text-emerald-300/80 text-sm font-medium">
                    هل تدير ميزانية لشركة كبرى؟ نوفر حلول ربط برمجي (API) وتقارير معتمدة لمراجعي الحسابات.
                  </p>
                </div>
                <button type="button" class="px-6 py-4 bg-emerald-500 text-white rounded-2xl font-black text-sm whitespace-nowrap hover:bg-emerald-400 transition-colors shadow-lg shadow-emerald-500/25">
                  طلب عرض مبيعات
                </button>
              </div>
            </div>
          </div>

          <!-- Right Column: Contact Form -->
          <div class="bg-white p-2 rounded-[3rem] border border-slate-100 shadow-2xl shadow-slate-200/40 relative">
            <div class="absolute -inset-4 bg-gradient-to-tr from-emerald-50 via-transparent to-slate-50 rounded-[3.5rem] -z-10 opacity-50"></div>
            
            <form [formGroup]="contactForm" (ngSubmit)="onSubmit()" class="bg-white p-8 md:p-12 rounded-[2.75rem] border border-slate-100 space-y-6">
              <div class="space-y-4">
                <h2 class="text-2xl font-black text-slate-800">أرسل رسالة سريعة</h2>
                <p class="text-sm text-slate-400 font-medium">سنقوم بالرد عليك خلال أقل من 12 ساعة عمل.</p>
              </div>

              <div class="space-y-4">
                <!-- Name -->
                <div class="space-y-2">
                  <label class="text-xs font-black text-slate-400 mr-2 uppercase tracking-widest">الاسم الكامل</label>
                  <input 
                    type="text" 
                    formControlName="name"
                    placeholder="مثال: أحمد محمد"
                    class="w-full bg-slate-50 border-2 border-transparent focus:border-emerald-500 focus:bg-white rounded-2xl px-6 py-4 text-sm font-bold transition-all outline-none"
                  >
                </div>

                <!-- Email -->
                <div class="space-y-2">
                  <label class="text-xs font-black text-slate-400 mr-2 uppercase tracking-widest">البريد الإلكتروني</label>
                  <input 
                    type="email" 
                    formControlName="email"
                    placeholder="name&#64;company.com"
                    class="w-full bg-slate-50 border-2 border-transparent focus:border-emerald-500 focus:bg-white rounded-2xl px-6 py-4 text-sm font-bold transition-all outline-none"
                  >
                </div>

                <!-- Topic Selection -->
                <div class="space-y-2">
                  <label class="text-xs font-black text-slate-400 mr-2 uppercase tracking-widest">نوع الاستفسار</label>
                  <select 
                    formControlName="topic"
                    class="w-full bg-slate-50 border-2 border-transparent focus:border-emerald-500 focus:bg-white rounded-2xl px-6 py-4 text-sm font-bold transition-all outline-none appearance-none"
                  >
                    <option value="support">دعم فني وتقني</option>
                    <option value="sharia">استفسار فقهي</option>
                    <option value="sales">مبيعات الشركات والبرو</option>
                    <option value="feedback">اقتراحات للتحسين</option>
                  </select>
                </div>

                <!-- Message -->
                <div class="space-y-2">
                  <label class="text-xs font-black text-slate-400 mr-2 uppercase tracking-widest">رسالتك</label>
                  <textarea 
                    rows="4"
                    formControlName="message"
                    placeholder="كيف يمكننا مساعدتك اليوم؟"
                    class="w-full bg-slate-50 border-2 border-transparent focus:border-emerald-500 focus:bg-white rounded-2xl px-6 py-4 text-sm font-bold transition-all outline-none resize-none"
                  ></textarea>
                </div>
              </div>

              <button 
                type="submit" 
                [disabled]="contactForm.invalid"
                class="w-full py-5 bg-slate-900 text-white rounded-[2rem] font-black text-lg shadow-xl shadow-slate-200 hover:bg-emerald-600 transition-all active:scale-95 disabled:opacity-50 disabled:bg-slate-300 disabled:scale-100"
              >
                إرسال الرسالة الآن 🚀
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  `,
  styles: [`
    :host { display: block; }
    select { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2394a3b8' stroke-width='3'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' d='M19.5 8.25l-7.5 7.5-7.5-7.5' /%3E%3C/svg%3E"); background-repeat: no-repeat; background-position: left 1rem center; background-size: 1.25rem; }
  `]
})
export class ContactPageComponent {
  private fb = inject(FormBuilder);

  readonly contactForm: FormGroup = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    topic: ['support', [Validators.required]],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  onSubmit() {
    if (this.contactForm.valid) {
      console.log('Sending message:', this.contactForm.value);
      alert('تم إرسال رسالتك بنجاح! فريقنا سيتواصل معك قريباً.');
      this.contactForm.reset({ topic: 'support' });
    }
  }
}
