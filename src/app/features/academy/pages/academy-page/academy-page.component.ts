import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ACADEMY_ARTICLES, Article } from '../../../../core/models/zakat.models';

/**
 * 🎓 AcademyPageComponent — صفحة أكاديمية الزكاة
 *
 * تعرض المقالات التعليمية مع فلترة حسب القسم.
 * كل مقال يحمل رابط /learn/:slug الذي يستخدم Router Input Binding.
 */
@Component({
  selector: 'app-academy-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './academy-page.component.html',
  styleUrl: './academy-page.component.css'
})
export class AcademyPageComponent {
  categories = [
    { id: 'all',      label: 'الكل',             icon: '📚' },
    { id: 'basics',   label: 'أساسيات الزكاة',   icon: '📖' },
    { id: 'assets',   label: 'أنواع الأصول',     icon: '💰' },
    { id: 'business', label: 'زكاة الشركات',     icon: '🏢' },
    { id: 'fitr',     label: 'زكاة الفطر',       icon: '🌙' },
  ];

  selectedCategory = signal('all');
  articles = ACADEMY_ARTICLES;

  get filteredArticles(): Article[] {
    const cat = this.selectedCategory();
    return cat === 'all' ? this.articles : this.articles.filter(a => a.category === cat);
  }
}
