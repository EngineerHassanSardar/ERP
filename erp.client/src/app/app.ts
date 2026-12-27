import { Component, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule, RouterOutlet, NavigationEnd, NavigationStart } from '@angular/router';
import { Subscription } from 'rxjs';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterModule, RouterOutlet],
  templateUrl: './app.html'
})
export class AppComponent implements OnDestroy {
  isSidebarPinned = true;
  isSidebarCollapsed = false;

  isInventoryOpen = false;
  isPurchasesOpen = false;
  isHrOpen = false;
  isReportsOpen = false;

  isLoginPage = true;

  private routerSub?: Subscription;

  constructor(private router: Router) {
    this.isLoginPage = this.checkIsLoginUrl(this.router.url);

    this.routerSub = this.router.events
      .pipe(filter((e): e is NavigationStart | NavigationEnd =>
        e instanceof NavigationStart || e instanceof NavigationEnd))
      .subscribe(event => {
        if (event instanceof NavigationStart) {
          this.isLoginPage = this.checkIsLoginUrl(event.url);
        } else {
          this.isLoginPage = this.checkIsLoginUrl(event.urlAfterRedirects);
        }
      });
  }

  private checkIsLoginUrl(url: string): boolean {
    if (!url) return true;
    const path = url.split('?')[0].split('#')[0];
    return path === '/login' || path === '' || path === '/';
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

  logout() {
    localStorage.removeItem('token');
    sessionStorage.removeItem('token');
    this.router.navigate(['/login']);
  }

  ngOnDestroy(): void {
    this.routerSub?.unsubscribe();
  }
}
