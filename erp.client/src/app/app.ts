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
  isSystemOpen = false;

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
      this.isSystemOpen = false;
    }
  }

  toggleInventory() { this.isInventoryOpen = !this.isInventoryOpen; }
  togglePurchases() { this.isPurchasesOpen = !this.isPurchasesOpen; }
  toggleHr()        { this.isHrOpen = !this.isHrOpen; }
  toggleReports()   { this.isReportsOpen = !this.isReportsOpen; }
  toggleSystem()    { this.isSystemOpen = !this.isSystemOpen; }

  logout() {
    // ✅ Save logout activity
    const log = JSON.parse(localStorage.getItem('activityLog') || '[]');
    log.unshift({
      id: Date.now(),
      userName: 'Admin User',
      userEmail: 'admin@nexus.com',
      role: 'Super Admin',
      action: 'Logout',
      time: new Date().toLocaleString(),
      uniqueId: 'USR-ADM-001',   // ⬅️ IP ki jagah Unique ID
      device: navigator.userAgent.includes('Edg') ? 'Windows / Edge' : 'Windows / Chrome',
      status: 'Success'
    });
    localStorage.setItem('activityLog', JSON.stringify(log));

    // Token hatao
    localStorage.removeItem('token');
    sessionStorage.removeItem('token');
    this.router.navigate(['/login']);
  }

  ngOnDestroy(): void {
    this.routerSub?.unsubscribe();
  }
}
