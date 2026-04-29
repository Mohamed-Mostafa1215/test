import { Component, input, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ACADEMY_ARTICLES } from '../../../../core/models/zakat.models';

/**
 * 📄 ArticlePageComponent — صفحة مقال فردي في الأكاديمية
 *
 * 🔗 يستخدم Router Component Input Binding:
 *     الـ :slug في المسار /learn/:slug يتحول تلقائياً إلى input()
 *     بدون الحاجة لـ ActivatedRoute أو subscribe.
 *
 * يعمل بفضل withComponentInputBinding() في app.config.ts
 */
@Component({
  selector: 'app-article-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './article-page.component.html',
  styles: [`:host { display: block; }`]
})
export class ArticlePageComponent {
  /** 🔗 يستقبل :slug من الرابط تلقائياً عبر Router Input Binding */
  slug = input('');

  /** المقال المطابق للـ slug — computed() */
  readonly article = computed(() =>
    ACADEMY_ARTICLES.find(a => a.slug === this.slug()) ?? null
  );
}
