import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SettingsService, AppSettings } from '../../shared/settings.service';
import { PopupComponent } from '../../shared/popup/popup.component';
import { ConfirmModalComponent } from '../../shared/confirm-modal/confirm-modal.component';

type TabId =
  | 'company' | 'branches' | 'users' | 'print'
  | 'categories' | 'payment' | 'tax' | 'system' | 'notifications';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, FormsModule, PopupComponent, ConfirmModalComponent],
  templateUrl: './settings.html'
})
export class SettingsComponent implements OnInit {
  isLoading = true;
  activeTab: TabId = 'company';

  tabs: { id: TabId; label: string; icon: string }[] = [
    { id: 'company',       label: 'Company',        icon: 'fa-building' },
    { id: 'branches',      label: 'Branches',       icon: 'fa-store' },
    { id: 'users',         label: 'Users & Roles',  icon: 'fa-user-shield' },
    { id: 'print',         label: 'Print & Invoice', icon: 'fa-print' },
    { id: 'categories',    label: 'Categories & Units', icon: 'fa-tags' },
    { id: 'payment',       label: 'Payment Methods', icon: 'fa-credit-card' },
    { id: 'tax',           label: 'Tax & Currency', icon: 'fa-percent' },
    { id: 'system',        label: 'System',         icon: 'fa-sliders' },
    { id: 'notifications', label: 'Notifications',  icon: 'fa-bell' }
  ];

  // Live copies of each section (edited by template)
  company!: AppSettings['company'];
  branches!: AppSettings['branches'];
  userRoles!: AppSettings['userRoles'];
  print!: AppSettings['print'];
  categoriesUnits!: AppSettings['categoriesUnits'];
  payment!: AppSettings['payment'];
  taxCurrency!: AppSettings['taxCurrency'];
  system!: AppSettings['system'];
  notifications!: AppSettings['notifications'];

  // Helpers for categories/units add
  newCategory = '';
  newUnit = '';

  // Popup + reset confirm
  showPopup = false;
  popupMessage = '';
  popupType: 'success' | 'error' | 'warning' = 'success';
  isResetOpen = false;

  constructor(private settings: SettingsService, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    setTimeout(() => {
      this.loadAll();
      this.isLoading = false;
      this.cdr.detectChanges();
    }, 300);
  }

  private loadAll() {
    const s = this.settings.all;
    this.company         = structuredClone(s.company);
    this.branches        = structuredClone(s.branches);
    this.userRoles       = structuredClone(s.userRoles);
    this.print           = structuredClone(s.print);
    this.categoriesUnits = structuredClone(s.categoriesUnits);
    this.payment         = structuredClone(s.payment);
    this.taxCurrency     = structuredClone(s.taxCurrency);
    this.system          = structuredClone(s.system);
    this.notifications   = structuredClone(s.notifications);
  }

  // ---------- SAVE ONE SECTION ----------
  save(key: keyof AppSettings) {
    const value = (this as any)[key];
    this.settings.update(key, structuredClone(value));
    this.notify(`${this.tabLabel(key)} saved.`, 'success');
  }

  // ---------- BRANCHES ----------
  setDefaultBranch(id: number) {
    this.branches.forEach(b => (b.isDefault = b.id === id));
  }

  addBranch() {
    const nextId = this.branches.length ? Math.max(...this.branches.map(b => b.id)) + 1 : 1;
    this.branches.push({
      id: nextId, name: 'New Branch', type: 'Shop',
      address: '', isDefault: false
    });
  }

  removeBranch(id: number) {
    const wasDefault = this.branches.find(b => b.id === id)?.isDefault;
    this.branches = this.branches.filter(b => b.id !== id);
    if (wasDefault && this.branches.length) this.branches[0].isDefault = true;
  }

  // ---------- CATEGORIES / UNITS ----------
  addCategory() {
    const v = this.newCategory.trim();
    if (!v) return;
    if (this.categoriesUnits.categories.includes(v)) {
      this.notify('Category already exists.', 'warning');
      return;
    }
    this.categoriesUnits.categories.push(v);
    this.newCategory = '';
  }
  removeCategory(i: number) { this.categoriesUnits.categories.splice(i, 1); }

  addUnit() {
    const v = this.newUnit.trim();
    if (!v) return;
    if (this.categoriesUnits.units.includes(v)) {
      this.notify('Unit already exists.', 'warning');
      return;
    }
    this.categoriesUnits.units.push(v);
    this.newUnit = '';
  }
  removeUnit(i: number) { this.categoriesUnits.units.splice(i, 1); }

  // ---------- RESET ALL ----------
  promptResetAll() { this.isResetOpen = true; }
  cancelReset() { this.isResetOpen = false; }

  confirmReset() {
    this.settings.resetAll();
    this.loadAll();
    this.isResetOpen = false;
    this.notify('All settings reset to defaults.', 'success');
  }

  // ---------- MISC ----------
  private tabLabel(key: keyof AppSettings): string {
    const t = this.tabs.find(x => x.id === key);
    return t?.label ?? 'Settings';
  }

  private notify(msg: string, type: 'success' | 'error' | 'warning') {
    this.popupMessage = msg;
    this.popupType = type;
    this.showPopup = true;
  }
}
