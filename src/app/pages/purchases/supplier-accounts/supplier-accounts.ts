import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { LoaderComponent } from '../../../shared/loader/loader.component';
import { PopupComponent } from '../../../shared/popup/popup.component';
import { ConfirmModalComponent } from '../../../shared/confirm-modal/confirm-modal.component';

@Component({
  selector: 'app-supplier-accounts',
  standalone: true,
  imports: [CommonModule, FormsModule, LoaderComponent, PopupComponent, ConfirmModalComponent],
  templateUrl: './supplier-accounts.html'
})
export class SupplierAccountsComponent {
  isLoading: boolean = false;
  loaderText: string = 'Loading Accounts...';

  isDeleteModalOpen: boolean = false;
  itemToDeleteId: number | null = null;

  showPopup: boolean = false;
  popupMessage: string = '';
  popupType: 'success' | 'error' | 'warning' = 'success';

  searchTerm: string = '';

  // Mock Supplier Data
  suppliers = [
    { supplierId: 15, name: 'Aurangzeb', totalPurchases: -2468940, paidAmount: 235860.00, paymentReceived: 1000.00, discountReceived: 0, remainingBalance: -4657205.00, totalRefund: 0, lastUpdated: '10/26/2026', company: 'PakCem Sup...' },
    { supplierId: 16, name: 'Ayzaz', totalPurchases: -65000, paidAmount: 65000.00, paymentReceived: 0.00, discountReceived: 0, remainingBalance: -3045265.00, totalRefund: 0, lastUpdated: '10/26/2026', company: 'Kohat Cement S...' },
    { supplierId: 17, name: 'Cheerat', totalPurchases: 0, paidAmount: 0.00, paymentReceived: 0.00, discountReceived: 0, remainingBalance: 0.00, totalRefund: 0, lastUpdated: '10/21/2026', company: 'Cheerat Cement ...' },
    { supplierId: 18, name: 'Deewan', totalPurchases: 0, paidAmount: 0.00, paymentReceived: 0.00, discountReceived: 0, remainingBalance: 0.00, totalRefund: 0, lastUpdated: '7/7/2026', company: 'Deewan Cement...' },
    { supplierId: 19, name: 'Kalim Haji Seb', totalPurchases: 0, paidAmount: 0.00, paymentReceived: 0.00, discountReceived: 0, remainingBalance: 0.00, totalRefund: 0, lastUpdated: '5/29/2025', company: 'BestWay Cemen...' },
    { supplierId: 20, name: 'Fazal Hameed', totalPurchases: 0, paidAmount: 0.00, paymentReceived: 0.00, discountReceived: 0, remainingBalance: 0.00, totalRefund: 0, lastUpdated: '11/19/2024', company: 'Lucky Cement S...' },
    { supplierId: 21, name: 'Sajjad', totalPurchases: 0, paidAmount: 0.00, paymentReceived: 0.00, discountReceived: 0, remainingBalance: 0.00, totalRefund: 0, lastUpdated: '6/3/2025', company: 'Yaar Stil Mills Ch...' },
    { supplierId: 22, name: 'Sanan', totalPurchases: 0, paidAmount: 0.00, paymentReceived: 0.00, discountReceived: 0, remainingBalance: 0.00, totalRefund: 0, lastUpdated: '6/20/2026', company: 'Afridi Steel Mills ...' },
    { supplierId: 23, name: 'Asad', totalPurchases: -1726340, paidAmount: 115400.00, paymentReceived: 1000.00, discountReceived: 0, remainingBalance: -1611940.00, totalRefund: 0, lastUpdated: '11/3/2026', company: 'Scrap Dealer ...' },
    { supplierId: 24, name: 'Siyar', totalPurchases: 0, paidAmount: 0.00, paymentReceived: 0.00, discountReceived: 0, remainingBalance: 0.00, totalRefund: 0, lastUpdated: '11/19/2024', company: 'Scrap Dealer Ma...' },
    { supplierId: 25, name: 'Naeem Shah', totalPurchases: 0, paidAmount: 0.00, paymentReceived: 0.00, discountReceived: 0, remainingBalance: 0.00, totalRefund: 0, lastUpdated: '6/2/2025', company: 'Building Wire Am...' },
    { supplierId: 26, name: 'Sohail', totalPurchases: 0, paidAmount: 0.00, paymentReceived: 0.00, discountReceived: 0, remainingBalance: 0.00, totalRefund: 0, lastUpdated: '4/21/2026', company: 'Bricks Dealer Pe...' },
    { supplierId: 27, name: 'Nawaz Damper', totalPurchases: 0, paidAmount: 0.00, paymentReceived: 0.00, discountReceived: 0, remainingBalance: 0.00, totalRefund: 0, lastUpdated: '5/29/2025', company: 'Khaka and Chip...' },
    { supplierId: 28, name: 'Ubaid', totalPurchases: 0, paidAmount: 0.00, paymentReceived: 0.00, discountReceived: 0, remainingBalance: 0.00, totalRefund: 0, lastUpdated: '5/29/2025', company: 'Crush Plant Jala...' },
    { supplierId: 29, name: 'Shakeel', totalPurchases: 0, paidAmount: 0.00, paymentReceived: 0.00, discountReceived: 0, remainingBalance: 0.00, totalRefund: 0, lastUpdated: '4/28/2025', company: 'Lahore Sanitary ...' },
    { supplierId: 32, name: 'Jehanzaib', totalPurchases: 0, paidAmount: 0.00, paymentReceived: 0.00, discountReceived: 0, remainingBalance: 0.00, totalRefund: 0, lastUpdated: '5/29/2025', company: 'Rai Swati' }
  ];

  // Filtered Results
  get filteredSuppliers() {
    if (!this.searchTerm) return this.suppliers;
    const term = this.searchTerm.toLowerCase();
    return this.suppliers.filter(s => 
      s.name.toLowerCase().includes(term) || 
      s.company.toLowerCase().includes(term) ||
      s.supplierId.toString().includes(term)
    );
  }

  // Totals
  get totalPurchasesSum() {
    return this.filteredSuppliers.reduce((sum, s) => sum + (s.totalPurchases || 0), 0);
  }

  get totalPaidSum() {
    return this.filteredSuppliers.reduce((sum, s) => sum + (s.paidAmount || 0), 0);
  }

  get totalBalanceSum() {
    return this.filteredSuppliers.reduce((sum, s) => sum + (s.remainingBalance || 0), 0);
  }

  // Actions
  promptDelete(id: number) {
    this.itemToDeleteId = id;
    this.isDeleteModalOpen = true;
  }

  cancelDelete() {
    this.isDeleteModalOpen = false;
    this.itemToDeleteId = null;
  }

  confirmDelete() {
    if (this.itemToDeleteId !== null) {
      this.suppliers = this.suppliers.filter(s => s.supplierId !== this.itemToDeleteId);
      this.notify('Supplier account deleted.', 'error');
    }
    this.isDeleteModalOpen = false;
    this.itemToDeleteId = null;
  }

  refresh() {
    this.isLoading = true;
    setTimeout(() => {
      this.isLoading = false;
      this.notify('Accounts refreshed.', 'success');
    }, 500);
  }

  notify(message: string, type: 'success' | 'error' | 'warning') {
    this.popupMessage = message;
    this.popupType = type;
    this.showPopup = true;
  }
}
