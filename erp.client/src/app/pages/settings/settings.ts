import { Component, OnInit, ChangeDetectorRef, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SettingsService, AppSettings } from '../../shared/settings.service';
import { ConfirmModalComponent } from '../../shared/confirm-modal/confirm-modal.component';
import { ToastComponent } from '../../shared/toast/toast.component';

type TabId =
  | 'company' | 'branches' | 'users' | 'print'
  | 'categories' | 'payment' | 'tax' | 'system' | 'notifications';

interface TabDef { id: TabId; label: string; icon: string; group: string; }

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, FormsModule, ConfirmModalComponent, ToastComponent],
  templateUrl: './settings.html'
})
export class SettingsComponent implements OnInit {
  isLoading = true;
  activeTab: TabId = 'company';
  searchQuery = '';

  tabs: TabDef[] = [
    { id: 'company',       label: 'Company',            icon: 'fa-building',     group: 'Business' },
    { id: 'branches',      label: 'Branches',           icon: 'fa-store',        group: 'Business' },
    { id: 'print',         label: 'Print & Invoice',    icon: 'fa-print',        group: 'Business' },
    { id: 'tax',           label: 'Tax & Currency',     icon: 'fa-percent',      group: 'Business' },
    { id: 'users',         label: 'Users & Roles',      icon: 'fa-user-shield',  group: 'Operations' },
    { id: 'payment',       label: 'Payment Methods',    icon: 'fa-credit-card',  group: 'Operations' },
    { id: 'categories',    label: 'Categories & Units', icon: 'fa-tags',         group: 'Operations' },
    { id: 'system',        label: 'System',             icon: 'fa-sliders',      group: 'Operations' },
    { id: 'notifications', label: 'Notifications',      icon: 'fa-bell',         group: 'Notifications' }
  ];

  // Draft copies
  company!: AppSettings['company'];
  branches!: AppSettings['branches'];
  userRoles!: AppSettings['userRoles'];
  print!: AppSettings['print'];
  categoriesUnits!: AppSettings['categoriesUnits'];
  payment!: AppSettings['payment'];
  taxCurrency!: AppSettings['taxCurrency'];
  system!: AppSettings['system'];
  notifications!: AppSettings['notifications'];

  // Snapshots for dirty detection
  private snapshots: Partial<Record<keyof AppSettings, string>> = {};

  // Helpers
  newCategory = '';
  newUnit = '';
  categorySearch = '';
  unitSearch = '';

  // Toast
  toastVisible = false;
  toastMessage = '';
  toastSub = '';
  toastType: 'success' | 'error' | 'warning' = 'success';

  // Reset confirm
  isResetOpen = false;

  constructor(private settings: SettingsService, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    setTimeout(() => {
      this.loadAll();
      this.isLoading = false;
      this.cdr.detectChanges();
    }, 300);
  }

  // ---------- LOAD ----------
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
    this.takeSnapshots();
  }

  private takeSnapshots() {
    this.snapshots = {
      company: JSON.stringify(this.company),
      branches: JSON.stringify(this.branches),
      userRoles: JSON.stringify(this.userRoles),
      print: JSON.stringify(this.print),
      categoriesUnits: JSON.stringify(this.categoriesUnits),
      payment: JSON.stringify(this.payment),
      taxCurrency: JSON.stringify(this.taxCurrency),
      system: JSON.stringify(this.system),
      notifications: JSON.stringify(this.notifications)
    };
  }

  // ---------- DIRTY DETECTION ----------
  isDirty(key: keyof AppSettings): boolean {
    return JSON.stringify((this as any)[key]) !== this.snapshots[key];
  }

  get anyDirty(): boolean {
    return (['company','branches','userRoles','print','categoriesUnits','payment','taxCurrency','system','notifications'] as (keyof AppSettings)[])
      .some(k => this.isDirty(k));
  }

  // Maps a tab id to its AppSettings key (users → userRoles)
  tabToSettingKey(tab: TabId): keyof AppSettings {
    return tab === 'users' ? 'userRoles' : (tab as keyof AppSettings);
  }

  // Breadcrumb label for the active tab
  get activeTabLabel(): string {
    return this.tabs.find(t => t.id === this.activeTab)?.label ?? 'General';
  }

  // ---------- SAVE ----------
  saveSection(key: keyof AppSettings) {
    this.settings.update(key, structuredClone((this as any)[key]));
    this.snapshots[key] = JSON.stringify((this as any)[key]);
    this.showToast(`${this.tabLabel(key)} saved.`, 'success', 'Changes written to localStorage');
  }

  saveAll() {
    const keys: (keyof AppSettings)[] = ['company','branches','userRoles','print','categoriesUnits','payment','taxCurrency','system','notifications'];
    keys.forEach(k => {
      this.settings.update(k, structuredClone((this as any)[k]));
      this.snapshots[k] = JSON.stringify((this as any)[k]);
    });
    this.showToast('All settings saved.', 'success', 'Every section is up to date');
  }

  discardAll() {
    this.loadAll();
    this.showToast('Changes discarded.', 'warning', 'Reverted to last saved state');
  }

  // Keyboard shortcut: Ctrl+S → Save all
  @HostListener('window:keydown', ['$event'])
  onKeyDown(e: KeyboardEvent) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
      e.preventDefault();
      if (!this.isLoading && this.anyDirty) this.saveAll();
    }
  }

  // ---------- RESET ALL ----------
  promptResetAll() { this.isResetOpen = true; }
  cancelReset() { this.isResetOpen = false; }

  confirmReset() {
    this.settings.resetAll();
    this.loadAll();
    this.isResetOpen = false;
    this.showToast('All settings reset.', 'success', 'Defaults restored');
  }

  // ---------- BRANCHES ----------
  setDefaultBranch(id: number) { this.branches.forEach(b => b.isDefault = b.id === id); }

  addBranch() {
    const nextId = this.branches.length ? Math.max(...this.branches.map(b => b.id)) + 1 : 1;
    this.branches.unshift({ id: nextId, name: '', type: 'Shop', address: '', isDefault: this.branches.length === 0 });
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
    if (this.categoriesUnits.categories.includes(v)) { this.showToast('Category already exists.', 'warning'); return; }
    this.categoriesUnits.categories.push(v);
    this.newCategory = '';
  }
  removeCategory(i: number) { this.categoriesUnits.categories.splice(i, 1); }
  moveCategory(i: number, dir: -1 | 1) {
    const j = i + dir;
    if (j < 0 || j >= this.categoriesUnits.categories.length) return;
    [this.categoriesUnits.categories[i], this.categoriesUnits.categories[j]] =
      [this.categoriesUnits.categories[j], this.categoriesUnits.categories[i]];
  }

  addUnit() {
    const v = this.newUnit.trim();
    if (!v) return;
    if (this.categoriesUnits.units.includes(v)) { this.showToast('Unit already exists.', 'warning'); return; }
    this.categoriesUnits.units.push(v);
    this.newUnit = '';
  }
  removeUnit(i: number) { this.categoriesUnits.units.splice(i, 1); }
  moveUnit(i: number, dir: -1 | 1) {
    const j = i + dir;
    if (j < 0 || j >= this.categoriesUnits.units.length) return;
    [this.categoriesUnits.units[i], this.categoriesUnits.units[j]] =
      [this.categoriesUnits.units[j], this.categoriesUnits.units[i]];
  }

  get filteredCategories(): string[] {
    const q = this.categorySearch.trim().toLowerCase();
    return q ? this.categoriesUnits.categories.filter(c => c.toLowerCase().includes(q)) : this.categoriesUnits.categories;
  }
  get filteredUnits(): string[] {
    const q = this.unitSearch.trim().toLowerCase();
    return q ? this.categoriesUnits.units.filter(u => u.toLowerCase().includes(q)) : this.categoriesUnits.units;
  }

  // ---------- TAB SEARCH ----------
  get visibleTabs(): TabDef[] {
    const q = this.searchQuery.trim().toLowerCase();
    if (!q) return this.tabs;
    return this.tabs.filter(t => t.label.toLowerCase().includes(q));
  }
  get groupedTabs(): { group: string; items: TabDef[] }[] {
    const groups = new Map<string, TabDef[]>();
    this.visibleTabs.forEach(t => {
      if (!groups.has(t.group)) groups.set(t.group, []);
      groups.get(t.group)!.push(t);
    });
    return [...groups.entries()].map(([group, items]) => ({ group, items }));
  }

  // ---------- HELPERS ----------
  private tabLabel(key: keyof AppSettings): string {
    const t = this.tabs.find(x => x.id === key);
    return t?.label ?? 'Settings';
  }

  private showToast(message: string, type: 'success' | 'error' | 'warning' = 'success', sub = '') {
    this.toastMessage = message;
    this.toastType = type;
    this.toastSub = sub;
    this.toastVisible = true;
    setTimeout(() => { this.toastVisible = false; }, 2800);
  }
}
