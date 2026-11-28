import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PopupComponent } from '../../../shared/popup/popup.component';
import { ConfirmModalComponent } from '../../../shared/confirm-modal/confirm-modal.component';

@Component({
  selector: 'app-driver-registration',
  standalone: true,
  imports: [CommonModule, FormsModule, PopupComponent, ConfirmModalComponent],
  templateUrl: './driver-registration.html'
})
export class DriverRegistrationComponent {
  showPopup = false;
  popupMessage = '';
  popupType: 'success' | 'error' | 'warning' = 'success';
  isDeleteModalOpen = false;
  itemToDeleteId: number | null = null;

  form = { name: '', email: '', contactNo: '', address: '', totalBalance: 0, remarks: '' };
  drivers = [
    { id: 1, name: 'Imran Driver', email: '', contactNo: '0345-4444444', address: 'Faisalabad', totalBalance: 3500, remarks: 'Truck driver' }
  ];
  nextId = 2;

  submit() {
    if (!this.form.name) { this.notify('Driver name is required.', 'warning'); return; }
    this.drivers.push({ id: this.nextId++, ...this.form });
    this.notify('Driver registered successfully!', 'success');
    this.reset();
  }

  reset() { this.form = { name: '', email: '', contactNo: '', address: '', totalBalance: 0, remarks: '' }; }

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
