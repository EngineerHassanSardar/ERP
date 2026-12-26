import { Routes } from '@angular/router';

// Auth
import { LoginComponent } from './pages/auth/login/login';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { EstimatorsComponent } from './pages/estimators/estimators.component';

// POS & Sales
import { PosTerminalComponent } from './pages/pos/pos-terminal/pos-terminal';
import { SaleDetailsComponent } from './pages/reports/sale-details/sale-details';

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

// Expenses
import { ExpensesComponent } from './pages/expenses/expenses';
// Settings
import { SettingsComponent } from './pages/settings/settings';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },

  // CORE APP
  { path: 'dashboard', component: DashboardComponent },
  { path: 'pos', component: PosTerminalComponent },
  { path: 'estimators', component: EstimatorsComponent },

  // INVENTORY
  { path: 'inventory/add-item', component: AddItemComponent },
  { path: 'inventory/total-items', component: TotalItemsComponent },
  { path: 'inventory/brands', component: BrandsComponent },
  { path: 'inventory/sub-brands', component: SubBrandsComponent },
  { path: 'inventory/item-list-driver', component: ItemListDriverComponent },
  { path: 'inventory/zero-item-list', component: ZeroItemListComponent },
  { path: 'inventory/stock-adjustment', component: StockAdjustmentComponent },
  { path: 'inventory/stock-ledger', component: StockLedgerComponent },
  { path: 'inventory/items-history', component: ItemsHistoryComponent },
  { path: 'inventory/brand-wise', component: BrandWiseComponent },
  { path: 'inventory/sub-brand-wise', component: SubBrandWiseComponent },

  // PURCHASES
  { path: 'purchases/add-purchase', component: AddPurchaseComponent },
  { path: 'purchases/refund-purchase', component: RefundPurchaseComponent },
  { path: 'purchases/purchase-list', component: PurchaseListComponent },
  { path: 'purchases/supplier-accounts', component: SupplierAccountsComponent },

  // HR
  { path: 'hr/user-registration', component: UserRegistrationComponent },
  { path: 'hr/customer-registration', component: CustomerRegistrationComponent },
  { path: 'hr/mazdoor-registration', component: MazdoorRegistrationComponent },
  { path: 'hr/driver-registration', component: DriverRegistrationComponent },
  { path: 'hr/admin-registration', component: AdminRegistrationComponent },
  { path: 'hr/account-registration', component: AccountRegistrationComponent },
  { path: 'hr/customer-list', component: CustomerListComponent },
  { path: 'hr/mazdoor-list', component: MazdoorListComponent },
  { path: 'hr/driver-list', component: DriverListComponent },
  { path: 'hr/booking-history', component: BookingHistoryComponent },
  { path: 'hr/customer-details', component: CustomerDetailsComponent },

  // REPORTS
  { path: 'reports/expenses-period', component: ExpensesPeriodComponent },
  { path: 'reports/expenses-each-day', component: ExpensesEachDayComponent },
  { path: 'reports/categories', component: CategoriesReportComponent },
  { path: 'reports/expense-ledger', component: ExpenseLedgerComponent },
  { path: 'reports/profit-by-area', component: ProfitByAreaComponent },
  { path: 'reports/purchase-report', component: PurchaseReportComponent },
  { path: 'reports/total-stock', component: TotalStockComponent },
  { path: 'reports/sub-project-stock', component: SubProjectStockComponent },
  { path: 'reports/sale-details', component: SaleDetailsComponent },
  { path: 'reports/customer-sale-report', component: CustomerSaleReportComponent },

  // EXPENSES
  { path: 'expenses', component: ExpensesComponent },

  // SETTINGS
  { path: 'settings', component: SettingsComponent },

  // WILDCARD — ALWAYS LAST
  { path: '**', redirectTo: 'dashboard' }
];
