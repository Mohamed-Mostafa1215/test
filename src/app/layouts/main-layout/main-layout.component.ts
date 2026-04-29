import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  template: `
    <div class="min-h-[calc(100vh-5rem)] w-full flex flex-col lg:flex-row bg-slate-50">
      <!-- Right Side (Workspace - 65%) -->
      <main class="w-full lg:w-[65%] p-4 sm:p-6 lg:p-10 overflow-y-auto order-1 lg:order-2">
        <router-outlet name="workspace"></router-outlet>
        <!-- Fallback if no named outlet -->
        <ng-content select="[workspace]"></ng-content>
      </main>

      <!-- Left Side (Knowledge Panel - 35%) -->
      <aside class="w-full lg:w-[35%] bg-white border-l border-slate-200 p-6 lg:p-8 overflow-y-auto shadow-[-10px_0_20px_rgba(0,0,0,0.02)] order-2 lg:order-1 knowledge-panel-bg">
        <router-outlet name="knowledge"></router-outlet>
        <!-- Fallback if no named outlet -->
        <ng-content select="[knowledge]"></ng-content>
      </aside>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      width: 100%;
    }
  `]
})
export class MainLayoutComponent {}
