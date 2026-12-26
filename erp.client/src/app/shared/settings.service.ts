import { Injectable } from '@angular/core';

export interface CompanySettings {
  name: string; logoText: string; address: string; phone: string;
  email: string; taxId: string; invoiceHeader: string; invoiceFooter: string;
}
export interface Branch {
  id: number; name: string; type: 'Shop' | 'Godown' | 'Office';
  address: string; isDefault: boolean;
}
export interface UserRolesSettings {
  defaultRole: string; minPasswordLength: number;
  requireUppercase: boolean; requireNumber: boolean;
  sessionTimeoutMin: number;
}
export interface PrintSettings {
  invoicePrefix: string; nextInvoiceNumber: number;
  paperSize: 'A4' | 'A5' | 'Thermal'; showProfitOnPrint: boolean;
  printCopies: number; footerText: string;
}
export interface CategoriesUnitsSettings {
  categories: string[]; units: string[];
}
export interface PaymentSettings {
  methods: { id: string; label: string; enabled: boolean }[];
  defaultMethod: string; allowCreditSale: boolean; defaultCreditLimit: number;
}
export interface TaxCurrencySettings {
  currencySymbol: string; taxEnabled: boolean; taxRate: number; taxLabel: string;
}
export interface SystemSettings {
  dateFormat: 'DD/MM/YYYY' | 'MM/DD/YYYY' | 'YYYY-MM-DD';
  timezone: string; lowStockThreshold: number; refreshIntervalSec: number;
}
export interface NotificationsSettings {
  reminderIntervalMin: number; lowStockAlert: boolean;
  expiryAlert: boolean; dailySummary: boolean;
}
export interface AppSettings {
  company: CompanySettings;
  branches: Branch[];
  userRoles: UserRolesSettings;
  print: PrintSettings;
  categoriesUnits: CategoriesUnitsSettings;
  payment: PaymentSettings;
  taxCurrency: TaxCurrencySettings;
  system: SystemSettings;
  notifications: NotificationsSettings;
}

const STORAGE_KEY = 'nexus-erp-settings-v1';

const DEFAULTS: AppSettings = {
  company: {
    name: 'Nexus ERP', logoText: 'N',
    address: 'Main Bazar, Lahore, Pakistan',
    phone: '0300-1234567', email: 'info@nexuserp.com',
    taxId: 'NTN-1234567-8',
    invoiceHeader: 'Thank you for your business',
    invoiceFooter: 'Goods once sold are not returnable without receipt.'
  },
  branches: [
    { id: 1, name: 'Main Shop', type: 'Shop', address: 'Main Bazar, Lahore', isDefault: true },
    { id: 2, name: 'Godown 1', type: 'Godown', address: 'Industrial Area', isDefault: false }
  ],
  userRoles: {
    defaultRole: 'Cashier', minPasswordLength: 6,
    requireUppercase: false, requireNumber: true, sessionTimeoutMin: 60
  },
  print: {
    invoicePrefix: 'INV-', nextInvoiceNumber: 1001,
    paperSize: 'A4', showProfitOnPrint: true, printCopies: 1,
    footerText: 'Powered by Nexus ERP'
  },
  categoriesUnits: {
    categories: ['Cement','Block','Bricks','Steel','SANATORY','Chips','Crush','Building Wire','General'],
    units: ['KG','Piece','Bag','SFT','Cft','Ltr']
  },
  payment: {
    methods: [
      { id: 'cash',   label: 'Cash',        enabled: true },
      { id: 'card',   label: 'Card / Bank', enabled: true },
      { id: 'cheque', label: 'Cheque',      enabled: true },
      { id: 'online', label: 'Online',      enabled: false }
    ],
    defaultMethod: 'cash',
    allowCreditSale: true,
    defaultCreditLimit: 50000
  },
  taxCurrency: {
    currencySymbol: 'Rs', taxEnabled: false, taxRate: 17, taxLabel: 'GST'
  },
  system: {
    dateFormat: 'DD/MM/YYYY', timezone: 'Asia/Karachi',
    lowStockThreshold: 10, refreshIntervalSec: 60
  },
  notifications: {
    reminderIntervalMin: 30, lowStockAlert: true,
    expiryAlert: false, dailySummary: true
  }
};

@Injectable({ providedIn: 'root' })
export class SettingsService {
  private state: AppSettings = this.loadFromStorage();

  get all(): AppSettings { return this.state; }

  update<K extends keyof AppSettings>(key: K, value: AppSettings[K]): void {
    this.state = { ...this.state, [key]: value };
    this.save();
  }

  resetAll(): AppSettings {
    this.state = structuredClone(DEFAULTS);
    this.save();
    return this.state;
  }

  private loadFromStorage(): AppSettings {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULTS);
      const parsed = JSON.parse(raw) as Partial<AppSettings>;
      return { ...DEFAULTS, ...parsed };
    } catch { return structuredClone(DEFAULTS); }
  }

  private save(): void {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state)); } catch {}
  }
}
