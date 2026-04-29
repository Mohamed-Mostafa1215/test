import { Component } from '@angular/core';
import { BentoDashboardComponent } from '../../components/bento-dashboard/bento-dashboard.component';

/**
 * 🏢 ProDashboardPageComponent — صفحة لوحة تحكم الشركات
 *
 * Lazy-loaded route for B2B Pro subscribers.
 */
@Component({
  selector: 'app-pro-dashboard-page',
  standalone: true,
  imports: [BentoDashboardComponent],
  template: `<app-bento-dashboard />`,
  styles: [`:host { display: block; }`]
})
export class ProDashboardPageComponent {}
