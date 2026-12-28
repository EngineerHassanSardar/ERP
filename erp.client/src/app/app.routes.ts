import { Routes, Router, CanActivateFn } from '@angular/router';
import { inject } from '@angular/core';

// Auth
import { LoginComponent } from './pages/auth/login/login';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { EstimatorsComponent } from './pages/estimators/estimators.component';

// POS & Sales
import { PosTerminalComponent } from './pages/pos/pos-terminal/pos-terminal';
import { SaleDetailsComponent } from './pages/reports/sale-details/sale-details';

// Expenses
import { ExpensesComponent } from './pages/expenses/expenses';

// System
import { UserRoleComponent } from './pages/System/system';
import { ActivityLogComponent } from './pages/System/activity-log.component'; // ⬅️ Naya

// Settings
import { SettingsComponent } from './pages/settings/settings';

// Inventory
import { AddItemComponent } from './pages/inventory/add-item/add-item';
import { TotalItemsComponent } from './pages/inventory/total-items/total-items';
import { BrandsComponent } from './pages/inventory/brands/brands';
import { SubBrandsComponent } from './pages/inventory/sub-brands/sub-brands';
import { ItemListDriverComponent } from './pages/inventory/item-list-driver/item-list-driver';
import { ZeroItemListComponent } from './pages/inventory/zero-item-list/zero-item-list';
import { StockAdjustmentComponent } from './pages/inventory/stock-adjustment/stock-adjustment';
import { StockLedgerComponent } from './pages/inventory/stock-ledger/stock-ledger';
import { ItemsHistoryComponent } from './pages/inventory/items-history/items-history';
import { BrandWiseComponent } from './pages/inventory/brand-wise/brand-wise';
import { SubBrandWiseComponent } from './pages/inventory/sub-brand-wise/sub-brand-wise';

// Purchases
import { AddPurchaseComponent } from './pages/purchases/add-purchase/add-purchase';
import { RefundPurchaseComponent } from './pages/purchases/refund-purchase/refund-purchase';
import { PurchaseListComponent } from './pages/purchases/purchase-list/purchase-list';
import { SupplierAccountsComponent } from './pages/purchases/supplier-accounts/supplier-accounts';

// HR
import { UserRegistrationComponent } from './pages/hr/user-registration/user-registration';
import { CustomerRegistrationComponent } from './pages/hr/customer-registration/customer-registration';
import { MazdoorRegistrationComponent } from './pages/hr/mazdoor-registration/mazdoor-registration';
import { DriverRegistrationComponent } from './pages/hr/driver-registration/driver-registration';
import { AdminRegistrationComponent } from './pages/hr/admin-registration/admin-registration';
import { AccountRegistrationComponent } from './pages/hr/account-registration/account-registration';
import { CustomerListComponent } from './pages/hr/customer-list/customer-list';
import { MazdoorListComponent } from './pages/hr/mazdoor-list/mazdoor-list';
import { DriverListComponent } from './pages/hr/driver-list/driver-list';
import { BookingHistoryComponent } from './pages/hr/booking-history/booking-history';
import { CustomerDetailsComponent } from './pages/hr/customer-details/customer-details';

// Reports
import { ExpensesPeriodComponent } from './pages/reports/expenses-period/expenses-period';
import { ExpensesEachDayComponent } from './pages/reports/expenses-each-day/expenses-each-day';
import { CategoriesReportComponent } from './pages/reports/categories/categories';
import { ExpenseLedgerComponent } from './pages/reports/expense-ledger/expense-ledger';
import { ProfitByAreaComponent } from './pages/reports/profit-by-area/profit-by-area';
import { PurchaseReportComponent } from './pages/reports/purchase-report/purchase-report';
import { TotalStockComponent } from './pages/reports/total-stock/total-stock';
import { SubProjectStockComponent } from './pages/reports/sub-project-stock/sub-project-stock';
import { CustomerSaleReportComponent } from './pages/reports/customer-sale-report/customer-sale-report';

/* ============================================================
   AUTH GUARD — token check karta hai
   ============================================================ */
export const authGuard: CanActivateFn = () => {
  const router = inject(Router);
  const token = localStorage.getItem('token') ?? sessionStorage.getItem('token');

  if (token) return true;

  router.navigate(['/login']);
  return false;
};

/* ============================================================
   ROUTES
   ============================================================ */
export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },

  // CORE APP (protected)
  { path: 'dashboard', component: DashboardComponent, canActivate: [authGuard] },
  { path: 'pos', component: PosTerminalComponent, canActivate: [authGuard] },
  { path: 'estimators', component: EstimatorsComponent, canActivate: [authGuard] },

  // INVENTORY (protected)
  { path: 'inventory/add-item', component: AddItemComponent, canActivate: [authGuard] },
  { path: 'inventory/total-items', component: TotalItemsComponent, canActivate: [authGuard] },
  { path: 'inventory/brands', component: BrandsComponent, canActivate: [authGuard] },
  { path: 'inventory/sub-brands', component: SubBrandsComponent, canActivate: [authGuard] },
  { path: 'inventory/item-list-driver', component: ItemListDriverComponent, canActivate: [authGuard] },
  { path: 'inventory/zero-item-list', component: ZeroItemListComponent, canActivate: [authGuard] },
  { path: 'inventory/stock-adjustment', component: StockAdjustmentComponent, canActivate: [authGuard] },
  { path: 'inventory/stock-ledger', component: StockLedgerComponent, canActivate: [authGuard] },
  { path: 'inventory/items-history', component: ItemsHistoryComponent, canActivate: [authGuard] },
  { path: 'inventory/brand-wise', component: BrandWiseComponent, canActivate: [authGuard] },
  { path: 'inventory/sub-brand-wise', component: SubBrandWiseComponent, canActivate: [authGuard] },

  // PURCHASES (protected)
  { path: 'purchases/add-purchase', component: AddPurchaseComponent, canActivate: [authGuard] },
  { path: 'purchases/refund-purchase', component: RefundPurchaseComponent, canActivate: [authGuard] },
  { path: 'purchases/purchase-list', component: PurchaseListComponent, canActivate: [authGuard] },
  { path: 'purchases/supplier-accounts', component: SupplierAccountsComponent, canActivate: [authGuard] },

  // HR (protected)
  { path: 'hr/user-registration', component: UserRegistrationComponent, canActivate: [authGuard] },
  { path: 'hr/customer-registration', component: CustomerRegistrationComponent, canActivate: [authGuard] },
  { path: 'hr/mazdoor-registration', component: MazdoorRegistrationComponent, canActivate: [authGuard] },
  { path: 'hr/driver-registration', component: DriverRegistrationComponent, canActivate: [authGuard] },
  { path: 'hr/admin-registration', component: AdminRegistrationComponent, canActivate: [authGuard] },
  { path: 'hr/account-registration', component: AccountRegistrationComponent, canActivate: [authGuard] },
  { path: 'hr/customer-list', component: CustomerListComponent, canActivate: [authGuard] },
  { path: 'hr/mazdoor-list', component: MazdoorListComponent, canActivate: [authGuard] },
  { path: 'hr/driver-list', component: DriverListComponent, canActivate: [authGuard] },
  { path: 'hr/booking-history', component: BookingHistoryComponent, canActivate: [authGuard] },
  { path: 'hr/customer-details', component: CustomerDetailsComponent, canActivate: [authGuard] },

  // REPORTS (protected)
  { path: 'reports/expenses-period', component: ExpensesPeriodComponent, canActivate: [authGuard] },
  { path: 'reports/expenses-each-day', component: ExpensesEachDayComponent, canActivate: [authGuard] },
  { path: 'reports/categories', component: CategoriesReportComponent, canActivate: [authGuard] },
  { path: 'reports/expense-ledger', component: ExpenseLedgerComponent, canActivate: [authGuard] },
  { path: 'reports/profit-by-area', component: ProfitByAreaComponent, canActivate: [authGuard] },
  { path: 'reports/purchase-report', component: PurchaseReportComponent, canActivate: [authGuard] },
  { path: 'reports/total-stock', component: TotalStockComponent, canActivate: [authGuard] },
  { path: 'reports/sub-project-stock', component: SubProjectStockComponent, canActivate: [authGuard] },
  { path: 'reports/sale-details', component: SaleDetailsComponent, canActivate: [authGuard] },
  { path: 'reports/customer-sale-report', component: CustomerSaleReportComponent, canActivate: [authGuard] },

  // EXPENSES
  { path: 'expenses', component: ExpensesComponent },

  // SETTINGS
  { path: 'settings', component: SettingsComponent, canActivate: [authGuard] },

  // SYSTEM — User & Role
  { path: 'settings/user-role', component: UserRoleComponent, canActivate: [authGuard] },

  // SYSTEM — Activity Log (⬅️ Naya)
  { path: 'settings/activity', component: ActivityLogComponent, canActivate: [authGuard] },

  // WILDCARD — must be last
  { path: '**', redirectTo: 'dashboard' }
];
