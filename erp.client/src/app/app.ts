import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule, RouterOutlet, NavigationEnd } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterModule, RouterOutlet],
  templateUrl: './app.html'
})
export class AppComponent {
  isSidebarPinned: boolean = true;
  isSidebarCollapsed: boolean = false;

  isInventoryOpen: boolean = false;
  isPurchasesOpen: boolean = false;
  isHrOpen: boolean = false;
  isReportsOpen: boolean = false;

  isLoginPage: boolean = false;

  constructor(private router: Router) {
    this.isLoginPage = this.router.url.startsWith('/login');

    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        this.isLoginPage = event.url === '/login' || event.url.startsWith('/login?');
      }
    });
  }

  toggleSidebar() {
    this.isSidebarPinned = !this.isSidebarPinned;
    this.isSidebarCollapsed = !this.isSidebarPinned;
  }

  onSidebarMouseEnter() {
    if (!this.isSidebarPinned) this.isSidebarCollapsed = false;
  }

  onSidebarMouseLeave() {
    if (!this.isSidebarPinned) {
      this.isSidebarCollapsed = true;
      this.isInventoryOpen = false;
      this.isPurchasesOpen = false;
      this.isHrOpen = false;
      this.isReportsOpen = false;
    }
  }

  toggleInventory() { this.isInventoryOpen = !this.isInventoryOpen; }
  togglePurchases() { this.isPurchasesOpen = !this.isPurchasesOpen; }
  toggleHr()        { this.isHrOpen = !this.isHrOpen; }
  toggleReports()   { this.isReportsOpen = !this.isReportsOpen; }
}
