import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PopupComponent } from '../../../shared/popup/popup.component';
import { ConfirmModalComponent } from '../../../shared/confirm-modal/confirm-modal.component';

@Component({
  selector: 'app-stock-adjustment',
  standalone: true,
  imports: [CommonModule, FormsModule, PopupComponent, ConfirmModalComponent],
  templateUrl: './stock-adjustment.html'
})
export class StockAdjustmentComponent implements OnInit {
  showPopup = false;
  popupMessage = '';
  popupType: 'success' | 'error' | 'warning' = 'success';
  isDeleteModalOpen = false;
  itemToDeleteId: number | null = null;

  isLoading = true;
  itemError = false;
  qtyError = false;

  form = {
    item: '',
    type: 'Increase',
    quantity: 0,
    reason: '',
    date: '2026-11-18'
  };

  adjustments = [
    { id: 1, item: 'Cherat Cement 50kg', type: 'Increase', qty: 20, reason: 'Recount', date: '2026-11-10' },
    { id: 2, item: 'Block 6"', type: 'Decrease', qty: 5, reason: 'Damaged', date: '2026-11-08' }
  ];
  nextId = 3;

  constructor(private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    setTimeout(() => {
      this.isLoading = false;
      this.cdr.detectChanges();   // 👈 this is what was missing
    }, 400);
  }

  submit() {
    this.itemError = !this.form.item || !this.form.item.trim();
    this.qtyError = !this.form.quantity || this.form.quantity <= 0;

    if (this.itemError || this.qtyError) {
      this.notify('Item and Quantity are required.', 'warning');
      return;
    }

    this.adjustments.push({
      id: this.nextId++,
      item: this.form.item,
      type: this.form.type,
      qty: this.form.quantity,
      reason: this.form.reason,
      date: this.form.date
    });
    this.notify('Stock adjusted successfully!', 'success');
    this.reset();
  }

  reset() {
    this.form = { item: '', type: 'Increase', quantity: 0, reason: '', date: '2026-11-18' };
    this.itemError = false;
    this.qtyError = false;
  }

  promptDelete(id: number) { this.itemToDeleteId = id; this.isDeleteModalOpen = true; }
  cancelDelete() { this.isDeleteModalOpen = false; this.itemToDeleteId = null; }

  confirmDelete() {
    if (this.itemToDeleteId !== null) {
      this.adjustments = this.adjustments.filter(a => a.id !== this.itemToDeleteId);
      this.notify('Adjustment deleted.', 'error');
    }
    this.isDeleteModalOpen = false;
    this.itemToDeleteId = null;
  }

  private notify(msg: string, type: 'success' | 'error' | 'warning') {
    this.popupMessage = msg;
    this.popupType = type;
    this.showPopup = true;
  }
}
