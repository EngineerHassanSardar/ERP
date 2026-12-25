import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PopupComponent } from '../../../shared/popup/popup.component';
import { ConfirmModalComponent } from '../../../shared/confirm-modal/confirm-modal.component';

@Component({
  selector: 'app-customer-registration',
  standalone: true,
  imports: [CommonModule, FormsModule, PopupComponent, ConfirmModalComponent],
  templateUrl: './customer-registration.html'
})
export class CustomerRegistrationComponent implements OnInit {
  showPopup = false;
  popupMessage = '';
  popupType: 'success' | 'error' | 'warning' = 'success';
  isDeleteModalOpen = false;
  itemToDeleteId: number | null = null;

  isLoading = true;
  nameError = false;

  form = { name: '', email: '', contactNo: '', address: '', totalBalance: 0, remarks: '' };
  customers = [
    { id: 1, name: 'Ahmed Traders', email: 'ahmed@traders.com', contactNo: '0321-2222222', address: 'Karachi', totalBalance: 5000, remarks: 'Regular customer' }
  ];
  nextId = 2;

  constructor(private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    setTimeout(() => { this.isLoading = false; this.cdr.detectChanges(); }, 400);
  }

  submit() {
    this.nameError = !this.form.name || !this.form.name.trim();
    if (this.nameError) { this.notify('Customer name is required.', 'warning'); return; }
    this.customers.push({ id: this.nextId++, ...this.form });
    this.notify('Customer registered successfully!', 'success');
    this.reset();
  }

  reset() {
    this.form = { name: '', email: '', contactNo: '', address: '', totalBalance: 0, remarks: '' };
    this.nameError = false;
  }

  promptDelete(id: number) { this.itemToDeleteId = id; this.isDeleteModalOpen = true; }
  cancelDelete() { this.isDeleteModalOpen = false; this.itemToDeleteId = null; }
  confirmDelete() {
    if (this.itemToDeleteId !== null) {
      this.customers = this.customers.filter(c => c.id !== this.itemToDeleteId);
      this.notify('Customer deleted.', 'error');
    }
    this.isDeleteModalOpen = false; this.itemToDeleteId = null;
  }

  private notify(msg: string, type: 'success' | 'error' | 'warning') {
    this.popupMessage = msg; this.popupType = type; this.showPopup = true;
  }
}
