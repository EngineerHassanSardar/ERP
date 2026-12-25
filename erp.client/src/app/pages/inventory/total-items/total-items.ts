import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { ConfirmModalComponent } from '../../../shared/confirm-modal/confirm-modal.component';
import { PopupComponent } from '../../../shared/popup/popup.component';
import { ActionButtonComponent } from '../../../shared/action-button/action-button';
import { LoaderComponent } from '../../../shared/loader/loader.component';

@Component({
  selector: 'app-total-items',
  standalone: true,
  imports: [CommonModule, FormsModule, ConfirmModalComponent, PopupComponent, ActionButtonComponent, LoaderComponent],
  templateUrl: './total-items.html'
})
export class TotalItemsComponent implements OnInit {
  searchTerm: string = '';
  editingRowId: number = -1;
  originalItemData: any = {};
  isNewRow: boolean = false;
  productSearchQuery: string = '';
  showSuggestions: boolean = false;
  filteredSuggestions: any[] = [];

  isLoading: boolean = false;
  loaderText: string = 'Loading...';
  isSaving: boolean = false;

  isDeleteModalOpen: boolean = false;
  itemToDeleteId: number | null = null;

  showPopup: boolean = false;
  popupMessage: string = '';
  popupType: 'success' | 'error' | 'warning' = 'success';

  inputCls = 'w-full rounded-md border border-blue-300 bg-white px-2 py-1.5 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20';

  masterProducts = [
    { barcode: '001', name: 'pakcem01', costPrice: 1314.00, project: 'Cement', subProject: 'PakCem', unit: 'KG' },
    { barcode: '1059', name: 'TP PIPE PN 16 2...', costPrice: 0.00, project: 'SANATORY', subProject: 'PPR', unit: 'Piece' }
  ];

  items = [
    { sNo: 1, barcode: '001', name: 'pakcem01', salePrice: 0.00, qty: 1, costPrice: 1314.00, profit: -1314.00, project: 'Cement', subProject: 'PakCem', unit: 'KG' },
    { sNo: 2, barcode: '1059', name: 'TP PIPE PN 16 2...', salePrice: 946.50, qty: 1, costPrice: 0.00, profit: 946.50, project: 'SANATORY', subProject: 'PPR', unit: 'Piece' }
  ];

  ngOnInit() {
    // Instant load
  }

  get filteredItems() {
    if (!this.searchTerm) return this.items;
    const term = this.searchTerm.toLowerCase();
    return this.items.filter(i => i.name.toLowerCase().includes(term) || i.barcode.includes(term));
  }

  get totalProfit(): number {
    return this.filteredItems.reduce((sum, i) => sum + (i.profit || 0), 0);
  }

  onSearchType(query: string) {
    this.productSearchQuery = query;
    if (query.length > 0) {
      this.filteredSuggestions = this.masterProducts.filter(p => p.name.toLowerCase().includes(query.toLowerCase()));
      this.showSuggestions = true;
    } else {
      this.showSuggestions = false;
    }
  }

  selectProduct(item: any, product: any) {
    item.name = product.name;
    item.barcode = product.barcode;
    item.costPrice = product.costPrice;
    item.project = product.project;
    item.subProject = product.subProject;
    item.unit = product.unit;
    this.productSearchQuery = product.name;
    this.showSuggestions = false;
    this.calculateProfit(item);
  }

  calculateProfit(item: any) {
    item.profit = ((item.salePrice || 0) - (item.costPrice || 0)) * (item.qty || 1);
  }

  toggleRow(item: any) {
    if (this.editingRowId !== -1 || this.isSaving) return;
    this.editingRowId = item.sNo;
    this.originalItemData = { ...item };
    this.productSearchQuery = item.name;
    this.showSuggestions = false;
  }

  // FAST SAVE
  saveEdit() {
    const item = this.items.find(i => i.sNo === this.editingRowId);
    if (!item || !item.name.trim()) {
      this.notify('Pick a product from the list before saving.', 'warning');
      return;
    }

    this.editingRowId = -1;
    this.isNewRow = false;
    this.showSuggestions = false;
    this.notify('Item updated successfully!', 'success');
  }

  cancelEdit() {
    if (this.isNewRow) {
      this.items = this.items.filter(i => i.sNo !== this.editingRowId);
    } else {
      const index = this.items.findIndex(i => i.sNo === this.editingRowId);
      if (index !== -1) this.items[index] = { ...this.originalItemData };
    }
    this.editingRowId = -1;
    this.isNewRow = false;
    this.showSuggestions = false;
  }

  addNewRow() {
    const nextId = this.items.length > 0 ? Math.max(...this.items.map(i => i.sNo)) + 1 : 1;
    const newItem = { sNo: nextId, barcode: '', name: '', salePrice: 0, qty: 1, costPrice: 0, profit: 0, project: '', subProject: '', unit: 'Piece' };
    this.items.unshift(newItem);
    this.toggleRow(newItem);
    this.isNewRow = true;
    this.notify('New row added. Please fill in the details.', 'warning');
  }

  promptDelete(id: number) {
    this.itemToDeleteId = id;
    this.isDeleteModalOpen = true;
  }

  cancelDelete() {
    this.isDeleteModalOpen = false;
    this.itemToDeleteId = null;
  }

  // FAST DELETE
  confirmDelete() {
    const id = this.itemToDeleteId;
    this.isDeleteModalOpen = false;
    this.itemToDeleteId = null;

    this.items = this.items.filter(i => i.sNo !== id);
    this.notify('Item deleted permanently.', 'error');
  }

  // FAST POPUP (No double setTimeout)
  private notify(message: string, type: 'success' | 'error' | 'warning') {
    this.popupMessage = message;
    this.popupType = type;
    this.showPopup = true;
  }
}
