import { Component, ElementRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { PopupComponent } from '../../../shared/popup/popup.component';

type PopupType = 'success' | 'error' | 'warning';

interface CartRow {
  sNo: number;
  barcode: string;
  productName: string;
  unit: string;
  qty: number;
  price: number;
  discount: number;
  total: number;
  isService?: boolean;
  mazdoor?: string;
  actualPrice?: number;
  serviceType?: 'Loading' | 'Unloading';
}

interface Product {
  barcode: string;
  name: string;
  category: string;
  unit: string;
  price: number;
}

@Component({
  selector: 'app-pos-terminal',
  standalone: true,
  imports: [CommonModule, FormsModule, PopupComponent],
  templateUrl: './pos-terminal.html',
  styleUrls: ['./pos-terminal.css']
})
export class PosTerminalComponent {
  // UI state
  customerType: 'Guest' | 'Customer' = 'Customer';
  selectedCustomerId: string = '';
  customerName: string = 'Walk-in Customer';
  customerBalance: number = 0;
  barcodeSearch: string = '';
  cart: CartRow[] = [];
  netDiscount: number = 0;
  paid: number = 0;
  paymentType: string = 'Cash Payment';

  // Edit-in-place state
  editingRowSNo: number | null = null;
  private originalRow: CartRow | null = null;
  private editingNewRow = false;
  isSaving = false;
  isLoading = false;

  // Product search
  showSuggestions = false;
  productSearchQuery = '';
  filteredSuggestions: Product[] = [];
  activeIndex = 0;

  // Popup
  showPopup = false;
  popupMessage = '';
  popupType: PopupType = 'success';

  // Mazdoor list
  mazdoorList = ['Gul Khan', 'Rehman', 'Sher Ali', 'Umar', 'Nangyal'];

  masterProducts: Product[] = [
    { barcode: '001', name: 'pakcem01', category: 'Cement', unit: 'Bag', price: 1500 },
    { barcode: '1059', name: 'TP PIPE PN 16', category: 'SANATORY', unit: 'Piece', price: 298 },
    { barcode: '1070', name: 'TP ELBOW 32M', category: 'SANATORY', unit: 'Piece', price: 80 }
  ];

  private host = inject(ElementRef<HTMLElement>);

  constructor(private router: Router) {}

  // ---------- DERIVED ----------
  get subTotal(): number {
    return this.cart.reduce((sum, item) => sum + item.total, 0);
  }
  get netPrice(): number {
    return Math.max(0, this.subTotal - this.netDiscount);
  }
  get totalPrice(): number { return this.subTotal; }
  get grandTotal(): number { return this.netPrice; }
  get balance(): number { return this.grandTotal - this.paid; }

  // Scanner status: active when no row is being edited
  get scannerActive(): boolean {
    return this.editingRowSNo === null;
  }

  // ---------- SCAN BAR ----------
  onBarcodeEnter() {
    if (this.editingRowSNo !== null) return;

    const term = this.barcodeSearch.trim().toLowerCase();
    if (!term) return;

    const found =
      this.masterProducts.find(p => p.barcode.toLowerCase() === term) ??
      this.masterProducts.find(p => p.name.toLowerCase().includes(term));

    if (found) {
      const existing = this.cart.find(c => c.barcode === found.barcode && !c.isService);
      if (existing) {
        existing.qty += 1;
        this.calculateRow(existing);
      } else {
        this.cart.unshift(this.makeRow(found, this.cart.length + 1));
        this.renumber();
      }
      this.barcodeSearch = '';
    } else {
      this.notify('Product not found in system!', 'warning');
    }

    // Refocus the scanner input for the next scan
    setTimeout(() => {
      document.querySelector<HTMLInputElement>('input[autofocus]')?.focus();
    }, 0);
  }

  private makeRow(product: Product, sNo: number): CartRow {
    return {
      sNo,
      barcode: product.barcode,
      productName: product.name,
      unit: product.unit,
      qty: 1,
      price: product.price,
      discount: 0,
      total: product.price
    };
  }

  // ---------- ADD NEW PRODUCT ROW (kept for compatibility) ----------
  addNewRow() {
    if (this.editingRowSNo !== null || this.isLoading || this.isSaving) return;

    const id = this.cart.length ? Math.max(...this.cart.map(r => r.sNo)) + 1 : 1;

    const blank: CartRow = {
      sNo: id,
      barcode: '',
      productName: '',
      unit: 'Piece',
      qty: 1,
      price: 0,
      discount: 0,
      total: 0
    };

    this.cart = [blank, ...this.cart];
    this.editingRowSNo = id;
    this.originalRow = null;
    this.editingNewRow = true;
    this.productSearchQuery = '';
    this.closeSuggestions();
    this.focusEditRow('product');
  }

  // ---------- ADD NEW MAZDOORI ROW (inline) ----------
  openMazdoori() {
    if (this.editingRowSNo !== null || this.isLoading || this.isSaving) return;

    const id = this.cart.length ? Math.max(...this.cart.map(r => r.sNo)) + 1 : 1;

    const blank: CartRow = {
      sNo: id,
      barcode: 'MAZ',
      productName: '',
      unit: 'Service',
      qty: 1,
      price: 0,
      discount: 0,
      total: 0,
      isService: true,
      mazdoor: '',
      actualPrice: 0,
      serviceType: 'Loading'
    };

    this.cart = [blank, ...this.cart];
    this.editingRowSNo = id;
    this.originalRow = null;
    this.editingNewRow = true;
    this.focusEditRow('serviceType');
  }

  toggleRow(item: CartRow) {
    if (this.editingRowSNo !== null || this.isSaving) return;

    this.originalRow = { ...item };
    this.editingNewRow = false;
    this.editingRowSNo = item.sNo;
    this.productSearchQuery = item.productName;
    this.closeSuggestions();
    this.focusEditRow(item.isService ? 'serviceType' : 'product');
  }

  saveEdit(addNext = false) {
    const item = this.cart.find(r => r.sNo === this.editingRowSNo);
    if (!item) return;

    // Validate
    if (item.isService) {
      if (!item.mazdoor || !item.mazdoor.trim()) {
        this.notify('Select a mazdoor.', 'warning');
        return;
      }
      if (!(item.price > 0)) {
        this.notify('Customer price is required.', 'warning');
        return;
      }
      if ((item.actualPrice ?? 0) < 0) {
        this.notify('Actual price cannot be negative.', 'warning');
        return;
      }
      const label = item.serviceType === 'Unloading' ? 'Un-Loading Mazdoori' : 'Loading Mazdoori';
      item.productName = `${label} - ${item.mazdoor}`;
      item.barcode = item.serviceType === 'Unloading' ? 'MAZ-UNLOAD' : 'MAZ-LOAD';
      item.unit = 'Service';
      item.qty = 1;
      item.discount = 0;
      item.total = item.price;
    } else {
      if (!item.productName.trim()) {
        this.notify('Product is required.', 'warning');
        return;
      }
      if (!(item.qty > 0)) {
        this.notify('Quantity must be greater than zero.', 'warning');
        return;
      }
      this.calculateRow(item);
    }

    this.isSaving = true;

    setTimeout(() => {
      this.isSaving = false;
      this.editingRowSNo = null;
      this.originalRow = null;
      this.editingNewRow = false;
      this.closeSuggestions();

      if (addNext) {
        this.addNewRow();
      } else {
        this.notify('Row saved.', 'success');
        // Refocus scanner after save (skip if a new row was opened)
        setTimeout(() => {
          document.querySelector<HTMLInputElement>('input[autofocus]')?.focus();
        }, 0);
      }
    }, 200);
  }

  cancelEdit() {
    if (this.editingRowSNo === null) return;

    if (this.editingNewRow) {
      this.cart = this.cart.filter(r => r.sNo !== this.editingRowSNo);
    } else if (this.originalRow) {
      const i = this.cart.findIndex(r => r.sNo === this.editingRowSNo);
      if (i >= 0) this.cart[i] = { ...this.originalRow };
    }

    this.editingRowSNo = null;
    this.originalRow = null;
    this.editingNewRow = false;
    this.closeSuggestions();
    this.renumber();

    // Refocus scanner after cancel
    setTimeout(() => {
      document.querySelector<HTMLInputElement>('input[autofocus]')?.focus();
    }, 0);
  }

  // ---------- PRODUCT SEARCH ----------
  private searchProducts(query: string): Product[] {
    const q = query.trim().toLowerCase();
    return q
      ? this.masterProducts.filter(p =>
          p.name.toLowerCase().includes(q) || p.barcode.toLowerCase().includes(q)
        )
      : [];
  }

  onSearchType(query: string, item: CartRow) {
    this.productSearchQuery = query;
    item.productName = query;
    this.filteredSuggestions = this.searchProducts(query);
    this.activeIndex = 0;
    this.showSuggestions = this.filteredSuggestions.length > 0;
  }

  openSuggestions(item: CartRow) {
    this.productSearchQuery = item.productName;
    this.filteredSuggestions = this.searchProducts(this.productSearchQuery);
    this.activeIndex = 0;
    this.showSuggestions = this.filteredSuggestions.length > 0;
  }

  selectProduct(item: CartRow, p: Product) {
    item.productName = p.name;
    item.barcode = p.barcode;
    item.unit = p.unit;
    item.price = p.price;
    item.qty = item.qty || 1;
    this.productSearchQuery = p.name;
    this.closeSuggestions();
    this.calculateRow(item);
  }

  closeSuggestions() {
    this.showSuggestions = false;
    this.filteredSuggestions = [];
  }

  onProductBlur() {
    setTimeout(() => this.closeSuggestions(), 120);
  }

  // ---------- KEYBOARD ----------
  focusNext(event: Event) {
    event.preventDefault();
    const target = event.target as HTMLElement;
    const row = target.closest('tr');
    if (!row) return;
    const fields = Array.from(row.querySelectorAll<HTMLElement>('[data-nav]'));
    const index = fields.indexOf(target);
    fields[index + 1]?.focus();
  }

  selectAll(event: Event) {
    (event.target as HTMLInputElement).select();
  }

  private focusEditRow(navName: string) {
    setTimeout(() => {
      this.host.nativeElement
        .querySelector(`tr.editing-row [data-nav="${navName}"]`)
        ?.focus();
    }, 0);
  }

  onProductKey(event: KeyboardEvent, item: CartRow) {
    const hasList = this.showSuggestions && this.filteredSuggestions.length > 0;

    switch (event.key) {
      case 'ArrowDown':
        if (hasList) {
          event.preventDefault();
          this.activeIndex = Math.min(this.activeIndex + 1, this.filteredSuggestions.length - 1);
        }
        break;

      case 'ArrowUp':
        if (hasList) {
          event.preventDefault();
          this.activeIndex = Math.max(this.activeIndex - 1, 0);
        }
        break;

      case 'Escape':
        this.closeSuggestions();
        break;

      case 'Enter':
        event.preventDefault();
        if (hasList && this.filteredSuggestions[this.activeIndex]) {
          this.selectProduct(item, this.filteredSuggestions[this.activeIndex]);
        }
        this.focusNext(event);
        break;

      case 'Tab':
        if (!event.shiftKey && hasList && this.filteredSuggestions[this.activeIndex]) {
          this.selectProduct(item, this.filteredSuggestions[this.activeIndex]);
        }
        break;
    }
  }

  onLastEnter(event: Event) {
    event.preventDefault();
    this.saveEdit(true);
  }

  // ---------- ROW CALC ----------
  calculateRow(item: CartRow) {
    if (item.isService) {
      item.qty = 1;
      item.discount = 0;
      item.total = Number(item.price) || 0;
      return;
    }
    item.qty = Number(item.qty) || 0;
    item.price = Number(item.price) || 0;
    item.discount = Number(item.discount) || 0;
    item.total = Math.max(0, (item.qty * item.price) - item.discount);
  }

  removeItem(index: number) {
    if (this.editingRowSNo !== null) return;
    this.cart.splice(index, 1);
    this.renumber();
  }

  clearCart() {
    if (this.editingRowSNo !== null) return;
    this.cart = [];
    this.paid = 0;
    this.netDiscount = 0;

    // Refocus scanner after clearing
    setTimeout(() => {
      document.querySelector<HTMLInputElement>('input[autofocus]')?.focus();
    }, 0);
  }

  // ---------- SUBMIT ----------
  submitSale() {
    if (this.editingRowSNo !== null) {
      this.notify('Save or cancel the row being edited first.', 'warning');
      return;
    }
    if (this.cart.length === 0) return;

    this.notify(
      `Receipt generated! Total: Rs ${this.grandTotal.toFixed(2)}, Paid: Rs ${this.paid.toFixed(2)}, Change: Rs ${this.balance.toFixed(2)}`,
      'success'
    );
    this.clearCart();
  }

  private renumber() {
    this.cart.forEach((row, i) => (row.sNo = i + 1));
  }

  // ---------- NAVIGATION ----------
  openNewCustomer() { this.router.navigate(['/hr/customer-registration']); }
  showProductDetails() { this.router.navigate(['/inventory/total-items']); }
  showPaymentDetails() { this.router.navigate(['/reports/sale-details']); }
  showReminders() { this.notify('No reminders.', 'warning'); }
  showBooking() { this.router.navigate(['/hr/booking-history']); }

  // ---------- POPUP ----------
  private notify(message: string, type: PopupType) {
    this.popupMessage = message;
    this.popupType = type;
    this.showPopup = true;
  }
}
