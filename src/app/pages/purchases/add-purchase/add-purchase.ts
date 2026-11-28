import { Component, ElementRef, ViewChild, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { LoaderComponent } from '../../../shared/loader/loader.component';
import { PopupComponent } from '../../../shared/popup/popup.component';
import { ConfirmModalComponent } from '../../../shared/confirm-modal/confirm-modal.component';

type PopupType = 'success' | 'error' | 'warning';

interface Supplier {
  id: number;
  name: string;
  phone: string;
  company: string;
  location: string;
  balance: number;
}

interface Product {
  barcode: string;
  name: string;
  costPrice: number;
  salePrice: number;
  category: string;
  subCategory: string;
  unit: string;
}

interface PurchaseRow {
  sNo: number;
  category: string;
  subCategory: string;
  productCode: string;
  nameENG: string;
  nameURD: string;
  unit: string;
  customerName: string;
  costPrice: number;
  quantity: number;
  loading: number;
  unLoading: number;
  karaya: number;
  loadingMazdoor: number;
  unLoadingMazdoor: number;
  driverName: string;
  otherAmount: number;
  otherAmountDesc: string;
  productSalePrice: number;
  margin: number;
  companyInvoice: string;
  companyInvDate: string;
  purchaseTotalAmount: number;
  totalCostPrice: number;
}

interface BillSnapshot {
  purchaseDate: string;
  selectedSupplierId: number | null;
  supplier: Supplier;
  items: PurchaseRow[];
  netDiscount: number;
  paid: number;
  bankName: string;
  branchCode: string;
  receiptNo: string;
  remarks: string;
  imagePreview: string | null;
}

interface PendingBill {
  id: number;
  label: string;
  snapshot: BillSnapshot;
}

interface LocalPurchase {
  purchaseDate: string;
  supplier: Supplier;
  items: PurchaseRow[];
  totalAmount: number;
  netDiscount: number;
  payable: number;
  paid: number;
  balance: number;
  bankName: string;
  branchCode: string;
  receiptNo: string;
  remarks: string;
  imagePreview: string | null;
  submittedAt: string;
}

@Component({
  selector: 'app-add-purchase',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    LoaderComponent,
    PopupComponent,
    ConfirmModalComponent
  ],
  templateUrl: './add-purchase.html'
})
export class AddPurchaseComponent {

  @ViewChild('paidInput') paidInput?: ElementRef<HTMLInputElement>;

  private host = inject(ElementRef<HTMLElement>);

  // STATE
  editingRowId = -1;
  isSaving = false;
  isLoading = false;
  loaderText = 'Saving purchase...';

  showNewSupplierForm = false;
  isDeleteModalOpen = false;
  itemToDeleteId: number | null = null;

  showPopup = false;
  popupMessage = '';
  popupType: PopupType = 'success';

  // BILL
  purchaseDate = this.today();

  // SUPPLIER
  selectedSupplierId: number | null = null;
  supplier: Supplier = this.emptySupplier();

  // PAYMENT
  netDiscount = 0;
  paid = 0;
  bankName = '';
  branchCode = '';
  receiptNo = '';
  remarks = '';
  imagePreview: string | null = null;

  // PENDING BILLS (memory only)
  pendingBills: PendingBill[] = [];
  selectedPendingId: number | null = null;

  // AUTOCOMPLETE
  showSuggestions = false;
  productSearchQuery = '';
  filteredSuggestions: Product[] = [];
  activeIndex = 0; // highlighted suggestion (keyboard)

  private originalItemData: PurchaseRow | null = null;
  private editingNewRow = false;

  // LOCAL PRODUCTS
  masterProducts: Product[] = [
    { barcode: '001', name: 'pakcem01', costPrice: 1314, salePrice: 1500, category: 'Cement', subCategory: 'PakCem', unit: 'KG' },
    { barcode: '1059', name: 'TP PIPE PN 16 2...', costPrice: 0, salePrice: 0, category: 'SANATORY', subCategory: 'PPR', unit: 'Piece' },
    { barcode: '1070', name: 'TP ELBOW 32M...', costPrice: 63.84, salePrice: 80, category: 'SANATORY', subCategory: 'PPR', unit: 'Piece' }
  ];

  // LOCAL SUPPLIERS
  suppliers: Supplier[] = [
    { id: 1, name: 'Aurangzeb', phone: '0300-1234567', company: 'PakCom', location: 'Lahore', balance: -465205 },
    { id: 2, name: 'Ayzaz', phone: '0300-7654321', company: 'Kohat Cement', location: 'Kohat', balance: -3045265 }
  ];

  // PURCHASE ITEMS
  purchases: PurchaseRow[] = [
    {
      sNo: 1,
      category: 'Cement',
      subCategory: 'PakCem',
      productCode: '001',
      nameENG: 'pakcem01',
      nameURD: 'پاک سیم',
      unit: 'KG',
      customerName: '',
      costPrice: 1314,
      quantity: 1,
      loading: 0,
      unLoading: 0,
      karaya: 0,
      loadingMazdoor: 0,
      unLoadingMazdoor: 0,
      driverName: '',
      otherAmount: 0,
      otherAmountDesc: '',
      productSalePrice: 1500,
      margin: 0,
      companyInvoice: '',
      companyInvDate: this.today(),
      purchaseTotalAmount: 1314,
      totalCostPrice: 1314
    }
  ];

  // LOCAL SUBMISSIONS (MEMORY ONLY)
  submittedPurchases: LocalPurchase[] = [];

  // ---------- HELPERS ----------
  private emptySupplier(): Supplier {
    return { id: 0, name: '', phone: '', company: '', location: '', balance: 0 };
  }

  private today(): string {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  private number(value: unknown): number {
    const n = Number(value);
    return Number.isFinite(n) ? Math.max(0, n) : 0;
  }

  private round(value: number): number {
    return Math.round((value + Number.EPSILON) * 100) / 100;
  }

  // ---------- SUPPLIER ----------
  onSupplierChange(): void {
    const found = this.suppliers.find(s => s.id === Number(this.selectedSupplierId));
    this.supplier = found ? { ...found } : this.emptySupplier();
  }

  toggleNewSupplier(): void {
    this.showNewSupplierForm = !this.showNewSupplierForm;

    if (this.showNewSupplierForm) {
      this.selectedSupplierId = null;
      this.supplier = this.emptySupplier();
    } else {
      this.onSupplierChange();
    }
  }

  saveNewSupplier(): void {
    const name = this.supplier.name.trim();

    if (!name) {
      this.notify('Supplier name is required.', 'warning');
      return;
    }

    const id = this.suppliers.length ? Math.max(...this.suppliers.map(s => s.id)) + 1 : 1;
    const added: Supplier = { ...this.supplier, id, name };

    this.suppliers = [...this.suppliers, added];
    this.selectedSupplierId = id;
    this.supplier = { ...added };
    this.showNewSupplierForm = false;

    this.notify('Supplier added successfully.', 'success');
  }

  // "Payment" button: jump to the Paid field
  focusPaid(): void {
    this.paidInput?.nativeElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => this.paidInput?.nativeElement.focus(), 300);
  }

  // ---------- ROWS ----------
  private emptyRow(sNo: number): PurchaseRow {
    return {
      sNo,
      category: '',
      subCategory: '',
      productCode: '',
      nameENG: '',
      nameURD: '',
      unit: 'Piece',
      customerName: '',
      costPrice: 0,
      quantity: 1,
      loading: 0,
      unLoading: 0,
      karaya: 0,
      loadingMazdoor: 0,
      unLoadingMazdoor: 0,
      driverName: '',
      otherAmount: 0,
      otherAmountDesc: '',
      productSalePrice: 0,
      margin: 0,
      companyInvoice: '',
      companyInvDate: this.purchaseDate,
      purchaseTotalAmount: 0,
      totalCostPrice: 0
    };
  }

  calculateTotals(item: PurchaseRow): void {
    item.costPrice = this.number(item.costPrice);
    item.quantity = this.number(item.quantity);
    item.loading = this.number(item.loading);
    item.unLoading = this.number(item.unLoading);
    item.karaya = this.number(item.karaya);
    item.loadingMazdoor = this.number(item.loadingMazdoor);
    item.unLoadingMazdoor = this.number(item.unLoadingMazdoor);
    item.otherAmount = this.number(item.otherAmount);

    const base = this.round(item.costPrice * item.quantity);

    item.purchaseTotalAmount = base;
    item.totalCostPrice = this.round(
      base +
      item.loading +
      item.unLoading +
      item.karaya +
      item.loadingMazdoor +
      item.unLoadingMazdoor +
      item.otherAmount
    );
  }

  addNewRow(): void {
    if (this.editingRowId !== -1 || this.isLoading || this.isSaving) return;

    const id = this.purchases.length ? Math.max(...this.purchases.map(p => p.sNo)) + 1 : 1;

    this.purchases = [this.emptyRow(id), ...this.purchases];

    this.editingRowId = id;
    this.originalItemData = null;
    this.editingNewRow = true;

    this.productSearchQuery = '';
    this.closeSuggestions();
    this.focusEditRow();
  }

  toggleRow(item: PurchaseRow): void {
    if (this.editingRowId !== -1 || this.isSaving) return;

    this.originalItemData = { ...item };
    this.editingNewRow = false;

    this.editingRowId = item.sNo;
    this.productSearchQuery = item.nameENG;

    this.closeSuggestions();
    this.focusEditRow();
  }

  saveEdit(addNext = false): void {
    const item = this.purchases.find(p => p.sNo === this.editingRowId);
    if (!item) return;

    if (!item.nameENG.trim()) {
      this.notify('Product name is required.', 'warning');
      return;
    }

    if (this.number(item.quantity) <= 0) {
      this.notify('Quantity must be greater than zero.', 'warning');
      return;
    }

    this.calculateTotals(item);
    this.isSaving = true;

    setTimeout(() => {
      this.isSaving = false;
      this.editingRowId = -1;
      this.originalItemData = null;
      this.editingNewRow = false;

      this.closeSuggestions();

      if (addNext) {
        this.addNewRow(); // ready for the next item
      } else {
        this.notify('Row saved.', 'success');
      }
    }, 200);
  }

  cancelEdit(): void {
    if (this.editingRowId === -1) return;

    if (this.editingNewRow) {
      this.purchases = this.purchases.filter(p => p.sNo !== this.editingRowId);
    } else if (this.originalItemData) {
      const index = this.purchases.findIndex(p => p.sNo === this.editingRowId);
      if (index >= 0) {
        this.purchases[index] = { ...this.originalItemData };
      }
    }

    this.editingRowId = -1;
    this.originalItemData = null;
    this.editingNewRow = false;

    this.closeSuggestions();
  }

  // ---------- PRODUCT SEARCH ----------
  private searchProducts(query: string): Product[] {
    const q = query.trim().toLowerCase();

    return q
      ? this.masterProducts.filter(p =>
          p.name.toLowerCase().includes(q) ||
          p.barcode.toLowerCase().includes(q)
        )
      : [];
  }

  onSearchType(query: string, item: PurchaseRow): void {
    this.productSearchQuery = query;
    item.nameENG = query;

    this.filteredSuggestions = this.searchProducts(query);
    this.activeIndex = 0;
    this.showSuggestions = this.filteredSuggestions.length > 0;
  }

  openSuggestions(item: PurchaseRow): void {
    this.productSearchQuery = item.nameENG;

    this.filteredSuggestions = this.searchProducts(this.productSearchQuery);
    this.activeIndex = 0;
    this.showSuggestions = this.filteredSuggestions.length > 0;
  }

  selectProduct(item: PurchaseRow, product: Product): void {
    item.nameENG = product.name;
    item.productCode = product.barcode;
    item.costPrice = product.costPrice;
    item.productSalePrice = product.salePrice;
    item.category = product.category;
    item.subCategory = product.subCategory;
    item.unit = product.unit;

    this.productSearchQuery = product.name;

    this.closeSuggestions();
    this.calculateTotals(item);
  }

  closeSuggestions(): void {
    this.showSuggestions = false;
    this.filteredSuggestions = [];
  }

  // ---------- KEYBOARD NAVIGATION ----------

  /** Move focus to the next field in the same row. */
  focusNext(event: Event): void {
    event.preventDefault();

    const target = event.target as HTMLElement;
    const row = target.closest('tr');
    if (!row) return;

    const fields = Array.from(row.querySelectorAll<HTMLElement>('[data-nav]'));
    const index = fields.indexOf(target);

    fields[index + 1]?.focus();
  }

  /** Focus a specific field (by data-nav name) in the same row. */
  private focusField(event: Event, name: string): void {
    const row = (event.target as HTMLElement).closest('tr');
    row?.querySelector<HTMLElement>(`[data-nav="${name}"]`)?.focus();
  }

  /** Select the content of a number input when focused. */
  selectAll(event: Event): void {
    (event.target as HTMLInputElement).select();
  }

  /** Focus the first field of the row being edited. */
  private focusEditRow(): void {
    setTimeout(() => {
      this.host.nativeElement
        .querySelector('tr.editing-row [data-nav="barcode"]')
        ?.focus();
    }, 0);
  }

  onBarcodeKey(event: KeyboardEvent, item: PurchaseRow): void {
    const isEnter = event.key === 'Enter';
    const isTab = event.key === 'Tab' && !event.shiftKey;

    if (!isEnter && !isTab) return;

    const code = (item.productCode || '').trim().toLowerCase();
    const match = code
      ? this.masterProducts.find(p => p.barcode.toLowerCase() === code)
      : undefined;

    if (match) {
      // Exact barcode: fill the product and jump straight to Qty
      event.preventDefault();
      this.selectProduct(item, match);
      this.focusField(event, 'qty');
      return;
    }

    if (isEnter) this.focusNext(event);
  }

  onProductKey(event: KeyboardEvent, item: PurchaseRow): void {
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
        // Tab picks the highlighted suggestion, then moves on naturally
        if (!event.shiftKey && hasList && this.filteredSuggestions[this.activeIndex]) {
          this.selectProduct(item, this.filteredSuggestions[this.activeIndex]);
        }
        break;
    }
  }

  /** Enter on the last field: save this row and open a new one. */
  onLastEnter(event: Event): void {
    event.preventDefault();
    this.saveEdit(true);
  }

  // ---------- DELETE ----------
  promptDelete(id: number): void {
    if (this.editingRowId !== -1 || this.isLoading) return;

    this.itemToDeleteId = id;
    this.isDeleteModalOpen = true;
  }

  cancelDelete(): void {
    this.isDeleteModalOpen = false;
    this.itemToDeleteId = null;
  }

  confirmDelete(): void {
    if (this.itemToDeleteId === null) {
      this.cancelDelete();
      return;
    }

    this.purchases = this.purchases.filter(p => p.sNo !== this.itemToDeleteId);

    this.cancelDelete();
    this.notify('Purchase row deleted.', 'success');
  }

  // ---------- TOTALS ----------
  getGrandTotal(): number {
    return this.round(
      this.purchases.reduce((sum, item) => sum + this.number(item.totalCostPrice), 0)
    );
  }

  getPayable(): number {
    return this.round(Math.max(0, this.getGrandTotal() - this.number(this.netDiscount)));
  }

  getBalance(): number {
    return this.round(this.getPayable() - this.number(this.paid));
  }

  // ---------- PICTURE ----------
  onImageSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      this.notify('Please choose an image file.', 'warning');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => (this.imagePreview = reader.result as string);
    reader.readAsDataURL(file);

    input.value = '';
  }

  removeImage(): void {
    this.imagePreview = null;
  }

  // ---------- PENDING BILLS ----------
  private takeSnapshot(): BillSnapshot {
    return {
      purchaseDate: this.purchaseDate,
      selectedSupplierId: this.selectedSupplierId,
      supplier: { ...this.supplier },
      items: this.purchases.map(p => ({ ...p })),
      netDiscount: this.netDiscount,
      paid: this.paid,
      bankName: this.bankName,
      branchCode: this.branchCode,
      receiptNo: this.receiptNo,
      remarks: this.remarks,
      imagePreview: this.imagePreview
    };
  }

  saveAsPending(): void {
    if (this.editingRowId !== -1) {
      this.notify('Save or cancel the row being edited first.', 'warning');
      return;
    }

    if (!this.purchases.length) {
      this.notify('Nothing to save. Add at least one item.', 'warning');
      return;
    }

    const id = this.pendingBills.length ? Math.max(...this.pendingBills.map(b => b.id)) + 1 : 1;
    const who = this.supplier.name || 'No supplier';

    this.pendingBills = [
      ...this.pendingBills,
      {
        id,
        label: `#${id} - ${who} - ${this.purchaseDate} - Rs ${this.getPayable().toFixed(2)}`,
        snapshot: this.takeSnapshot()
      }
    ];

    this.resetBill();
    this.notify('Bill saved as pending.', 'success');
  }

  loadPending(): void {
    if (this.selectedPendingId === null) return;

    const bill = this.pendingBills.find(b => b.id === Number(this.selectedPendingId));
    if (!bill) return;

    const s = bill.snapshot;

    this.purchaseDate = s.purchaseDate;
    this.selectedSupplierId = s.selectedSupplierId;
    this.supplier = { ...s.supplier };
    this.purchases = s.items.map(p => ({ ...p }));
    this.netDiscount = s.netDiscount;
    this.paid = s.paid;
    this.bankName = s.bankName;
    this.branchCode = s.branchCode;
    this.receiptNo = s.receiptNo;
    this.remarks = s.remarks;
    this.imagePreview = s.imagePreview;

    // Loaded bill is removed from the pending list
    this.pendingBills = this.pendingBills.filter(b => b.id !== bill.id);
    this.selectedPendingId = null;

    this.notify('Pending bill loaded.', 'success');
  }

  // ---------- CLEAR / RESET ----------
  private resetBill(): void {
    this.purchases = [];
    this.purchaseDate = this.today();
    this.selectedSupplierId = null;
    this.supplier = this.emptySupplier();
    this.showNewSupplierForm = false;

    this.netDiscount = 0;
    this.paid = 0;
    this.bankName = '';
    this.branchCode = '';
    this.receiptNo = '';
    this.remarks = '';
    this.imagePreview = null;

    this.editingRowId = -1;
    this.originalItemData = null;
    this.editingNewRow = false;
    this.selectedPendingId = null;

    this.closeSuggestions();
  }

  clearBill(): void {
    this.resetBill();
    this.notify('Bill cleared.', 'success');
  }

  // ---------- SUBMIT ----------
  submitPurchase(): void {
    if (this.isLoading || this.isSaving) return;

    if (this.editingRowId !== -1) {
      this.notify('Save or cancel the row being edited first.', 'warning');
      return;
    }

    if (!this.purchases.length) {
      this.notify('Add at least one item first.', 'warning');
      return;
    }

    if (!this.supplier.name.trim()) {
      this.notify('Select or add a supplier first.', 'warning');
      return;
    }

    const invalid = this.purchases.find(
      p => !p.nameENG.trim() || this.number(p.quantity) <= 0
    );

    if (invalid) {
      this.notify(
        `Check row ${invalid.sNo}: product and positive quantity are required.`,
        'warning'
      );
      return;
    }

    if (this.number(this.paid) > this.getPayable()) {
      this.notify('Paid amount cannot be more than the payable amount.', 'warning');
      return;
    }

    this.isLoading = true;
    this.loaderText = 'Saving purchase locally...';

    const record: LocalPurchase = {
      purchaseDate: this.purchaseDate,
      supplier: { ...this.supplier },
      items: this.purchases.map(p => ({ ...p })),
      totalAmount: this.getGrandTotal(),
      netDiscount: this.number(this.netDiscount),
      payable: this.getPayable(),
      paid: this.number(this.paid),
      balance: this.getBalance(),
      bankName: this.bankName,
      branchCode: this.branchCode,
      receiptNo: this.receiptNo,
      remarks: this.remarks,
      imagePreview: this.imagePreview,
      submittedAt: new Date().toISOString()
    };

    setTimeout(() => {
      this.submittedPurchases = [...this.submittedPurchases, record];

      this.isLoading = false;
      this.resetBill();

      this.notify(
        'Purchase saved in local memory only. Connect an API for permanent storage.',
        'success'
      );
    }, 300);
  }

  // ---------- NOTIFICATIONS ----------
  private notify(message: string, type: PopupType): void {
    this.popupMessage = message;
    this.popupType = type;
    this.showPopup = true;
  }
}
