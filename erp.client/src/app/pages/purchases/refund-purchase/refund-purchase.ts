import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { LoaderComponent } from '../../../shared/loader/loader.component';
import { PopupComponent } from '../../../shared/popup/popup.component';

@Component({
  selector: 'app-refund-purchase',
  standalone: true,
  imports: [CommonModule, FormsModule, LoaderComponent, PopupComponent],
  templateUrl: './refund-purchase.html'
})
export class RefundPurchaseComponent {
  isLoading: boolean = false;
  loaderText: string = 'Processing Refund...';
  showPopup: boolean = false;
  popupMessage: string = '';
  popupType: 'success' | 'error' | 'warning' = 'success';

  // Supplier
  suppliers = [
    { id: 1, name: 'Aurangzeb', phone: '0300-1234567', company: 'PakCom', location: 'Lahore', balance: -465205 },
    { id: 2, name: 'Ayzaz', phone: '0300-7654321', company: 'Kohat Cement', location: 'Kohat', balance: -3045265 }
  ];
  selectedSupplierId: number | null = null;
  supplier = { id: 0, name: '', phone: '', company: '', location: '', balance: 0 };

  // Form Data (All fields from screenshot)
  form = {
    category: 'General',
    subCategory: '',
    productCode: '',
    nameENG: '',
    nameURD: '',
    customerName: '',
    costPrice: 0,
    quantity: 0,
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
    companyInvDate: '2026-11-04'
  };

  // Cart
  cartItems: any[] = [];

  // Totals
  totals = {
    totalAmount: 0,
    netDiscount: 0,
    grandTotal: 0,
    received: 0,
    balance: 0
  };

  payment = { bankName: '', branchCode: '', receiptNo: '', remarks: '' };

  // Methods
  onSupplierChange() {
    if (this.selectedSupplierId) {
      const sup = this.suppliers.find(s => s.id === this.selectedSupplierId);
      if (sup) this.supplier = { ...sup };
    }
  }

  calculateTotals() {
    const base = (this.form.costPrice || 0) * (this.form.quantity || 1);
    const charges = (this.form.loading || 0) + (this.form.unLoading || 0) + (this.form.karaya || 0) + 
                    (this.form.loadingMazdoor || 0) + (this.form.unLoadingMazdoor || 0) + (this.form.otherAmount || 0);
    this.totals.totalAmount = base + charges;
    this.totals.grandTotal = this.totals.totalAmount - this.totals.netDiscount;
    this.totals.balance = this.totals.grandTotal - this.totals.received;
  }

  addToCart() {
    if (!this.form.nameENG) {
      this.notify('Please enter a product name.', 'warning');
      return;
    }
    const newItem = { ...this.form, sNo: this.cartItems.length + 1, total: (this.form.costPrice * this.form.quantity) };
    this.cartItems.push(newItem);
    this.resetForm();
    this.calculateTotals();
    this.notify('Item added to refund list.', 'success');
  }

  resetForm() {
    this.form = {
      category: 'General', subCategory: '', productCode: '', nameENG: '', nameURD: '', customerName: '',
      costPrice: 0, quantity: 0, loading: 0, unLoading: 0, karaya: 0, loadingMazdoor: 0, unLoadingMazdoor: 0,
      driverName: '', otherAmount: 0, otherAmountDesc: '', productSalePrice: 0, margin: 0, companyInvoice: '', companyInvDate: '2026-11-04'
    };
  }

  removeItem(index: number) {
    this.cartItems.splice(index, 1);
    this.calculateTotals();
  }

  submitRefund() {
    if (this.cartItems.length === 0) {
      this.notify('Cart is empty.', 'warning');
      return;
    }
    this.isLoading = true;
    setTimeout(() => {
      this.isLoading = false;
      this.notify('Refund processed successfully!', 'success');
      this.cartItems = [];
      this.calculateTotals();
    }, 800);
  }

  notify(message: string, type: 'success' | 'error' | 'warning') {
    this.popupMessage = message;
    this.popupType = type;
    this.showPopup = true;
  }
}
