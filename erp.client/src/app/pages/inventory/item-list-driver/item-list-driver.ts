import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PopupComponent } from '../../../shared/popup/popup.component';
import { ConfirmModalComponent } from '../../../shared/confirm-modal/confirm-modal.component';

@Component({
  selector: 'app-item-list-driver',
  standalone: true,
  imports: [CommonModule, FormsModule, PopupComponent, ConfirmModalComponent],
  templateUrl: './item-list-driver.html'
})
export class ItemListDriverComponent {
  showPopup = false;
  popupMessage = '';
  popupType: 'success' | 'error' | 'warning' = 'success';
  isDeleteModalOpen = false;
  itemToDeleteId: number | null = null;

  nameError = false;
  searchTerm = '';

  form = { driverName: '', phone: '', licenseNo: '', address: '' };
  drivers = [
    { id: 1, driverName: 'Eisa', phone: '0300-1112223', licenseNo: 'LHR-2024-001', address: 'Lahore' },
    { id: 2, driverName: 'Salman', phone: '0300-3334445', licenseNo: 'LHR-2024-002', address: 'Karachi' }
  ];
  nextId = 3;

  get filteredDrivers() {
    if (!this.searchTerm) return this.drivers;
    const term = this.searchTerm.toLowerCase();
    return this.drivers.filter(d =>
      d.driverName.toLowerCase().includes(term) ||
      d.licenseNo.toLowerCase().includes(term) ||
      d.phone.includes(term)
    );
  }

  submit() {
    if (!this.form.driverName || !this.form.driverName.trim()) {
      this.nameError = true;
      this.notify('Driver name is required.', 'warning');
      return;
    }
    this.nameError = false;
    this.drivers.push({ id: this.nextId++, ...this.form });
    this.notify('Driver added successfully!', 'success');
    this.reset();
  }

  reset() {
    this.form = { driverName: '', phone: '', licenseNo: '', address: '' };
    this.nameError = false;
  }

  promptDelete(id: number) { this.itemToDeleteId = id; this.isDeleteModalOpen = true; }
  cancelDelete() { this.isDeleteModalOpen = false; this.itemToDeleteId = null; }
  confirmDelete() {
    if (this.itemToDeleteId !== null) {
      this.drivers = this.drivers.filter(d => d.id !== this.itemToDeleteId);
      this.notify('Driver deleted.', 'error');
    }
    this.isDeleteModalOpen = false; this.itemToDeleteId = null;
  }

  private notify(msg: string, type: 'success' | 'error' | 'warning') {
    this.popupMessage = msg; this.popupType = type; this.showPopup = true;
  }
}
