import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'zakat-calculator', pathMatch: 'full' },
  {
    path: 'zakat-calculator',
    loadComponent: () =>
      import('./features/zakat-calculator/pages/calculator-page/calculator-page.component')
        .then(c => c.CalculatorPageComponent),
  },
  {
    path: 'academy',
    loadComponent: () =>
      import('./features/academy/pages/academy-page/academy-page.component')
        .then(c => c.AcademyPageComponent),
  },
  {
    path: 'pricing',
    loadComponent: () =>
      import('./features/pricing/pricing-page.component')
        .then(c => c.PricingPageComponent),
  },
  {
    path: 'contact',
    loadComponent: () =>
      import('./features/contact/contact-page.component')
        .then(c => c.ContactPageComponent),
  },
  {
    // 🔗 Router Input Binding — :slug يتحول تلقائياً إلى input() في المكون
    path: 'learn/:slug',
    loadComponent: () =>
      import('./features/academy/pages/article-page/article-page.component')
        .then(c => c.ArticlePageComponent),
  },
  {
    path: 'pro-dashboard',
    loadComponent: () =>
      import('./features/pro-dashboard/pages/pro-dashboard-page/pro-dashboard-page.component')
        .then(c => c.ProDashboardPageComponent),
  },
  {
    path: '**',
    loadComponent: () =>
      import('./features/not-found/not-found-page.component')
        .then(c => c.NotFoundPageComponent),
  },
];
