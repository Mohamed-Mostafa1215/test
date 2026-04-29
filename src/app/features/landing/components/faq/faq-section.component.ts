import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

interface FaqItem {
  question: string;
  answer: string;
}

@Component({
  selector: 'app-faq-section',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="bg-white py-24 px-6 font-cairo" dir="rtl">
      <div class="max-w-7xl mx-auto">
        <!-- Header -->
        <div class="text-center mb-16 space-y-4">
          <h2 class="text-3xl md:text-5xl font-black text-slate-900 tracking-tight">الأسئلة الشائعة</h2>
          <p class="text-slate-500 font-medium max-w-2xl mx-auto">كل ما تحتاج لمعرفته حول دقة الحسابات، الأمان، وكيفية عمل منصة نِصاب.</p>
        </div>

        <!-- Accordion Container -->
        <div class="max-w-3xl mx-auto space-y-4">
          @for (item of faqs; track item.question; let i = $index) {
            <div 
              class="group border border-slate-200 rounded-2xl transition-all duration-300 overflow-hidden shadow-sm hover:shadow-md"
              [class.border-emerald-500]="openIndex() === i"
              [class.bg-slate-50]="openIndex() === i"
              [class.bg-white]="openIndex() !== i"
            >
              <!-- Question Header -->
              <button 
                type="button"
                (click)="toggle(i)"
                class="flex justify-between items-center w-full p-6 text-right font-bold text-slate-800 outline-none select-none transition-colors"
                [class.text-emerald-700]="openIndex() === i"
              >
                <span class="text-lg md:text-xl">{{ item.question }}</span>
                <div 
                  class="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300"
                  [class.bg-emerald-500]="openIndex() === i"
                  [class.text-white]="openIndex() === i"
                  [class.bg-slate-100]="openIndex() !== i"
                  [class.text-slate-400]="openIndex() !== i"
                  [class.rotate-180]="openIndex() === i"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                    <path d="m6 9 6 6 6-6"/>
                  </svg>
                </div>
              </button>

              <!-- Answer Body -->
              <div 
                class="transition-all duration-300 ease-in-out"
                [style.max-height]="openIndex() === i ? '200px' : '0'"
                [style.opacity]="openIndex() === i ? '1' : '0'"
              >
                <div class="px-6 pb-6 text-slate-600 leading-relaxed text-base border-t border-slate-100 pt-4">
                  {{ item.answer }}
                </div>
              </div>
            </div>
          }
        </div>

        <!-- CTA -->
        <div class="mt-16 text-center">
          <p class="text-slate-400 font-bold mb-4">هل لديك سؤال آخر؟</p>
          <a routerLink="/contact" class="inline-flex items-center gap-2 text-emerald-600 font-extrabold hover:text-emerald-700 transition-colors group">
            تحدث مع فريق الدعم الفقهي والتقني
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="group-hover:translate-x-[-4px] transition-transform">
              <path d="m15 18-6-6 6-6"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  `,
  styles: [`
    :host { display: block; }
  `]
})
export class FaqSectionComponent {
  readonly openIndex = signal<number | null>(0);

  readonly faqs: FaqItem[] = [
    {
      question: 'هل الأرقام وحسابات الزكاة دقيقة شرعياً؟',
      answer: 'نعم، نعتمد بشكل كامل على المعايير الشرعية الصادرة عن المجامع الفقهية الكبرى. يقوم النظام بحساب نصاب الذهب والفضة لحظياً بناءً على أسعار السوق، مع تطبيق نسب الزكاة المقررة (2.5%) على الأوعية الزكوية المختلفة.'
    },
    {
      question: 'هل تشاركون بياناتي المالية مع أي جهة حكومية أو خاصة؟',
      answer: 'مستحيل تماماً. منصة نِصاب تعتمد مبدأ "الخصوصية القصوى". جميع بياناتك ومبالغك تُعالج محلياً في متصفحك ولا يتم رفعها أو تخزينها في خوادمنا. نحن لا نطلب حتى ربط حسابك البنكي، بل تعتمد على مدخلاتك اليدوية.'
    },
    {
      question: 'كيف يتم حساب سعر الذهب والفضة اللحظي؟',
      answer: 'نقوم بالربط المباشر (API) مع البورصات العالمية والمتعاملين المحليين لتحديث الأسعار كل 5 دقائق. هذا يضمن أن يكون حساب النصاب دقيقاً حتى اللحظة التي تقوم فيها بالحساب.'
    },
    {
      question: 'هل توفر المنصة فتاوى لحالات خاصة؟',
      answer: 'نِصاب هي أداة حسابية وليست دار إفتاء. ومع ذلك، نوفر شروحات مبسطة (Tooltip) لكل حقل بناءً على الفتاوى الشائعة. للحالات المعقدة جداً، نوصيك باستشارة عالم فقه متخصص.'
    }
  ];

  toggle(index: number) {
    this.openIndex.set(this.openIndex() === index ? null : index);
  }
}
