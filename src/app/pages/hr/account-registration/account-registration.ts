import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PopupComponent } from '../../../shared/popup/popup.component';
import { ConfirmModalComponent } from '../../../shared/confirm-modal/confirm-modal.component';

@Component({
  selector: 'app-account-registration',
  standalone: true,
  imports: [CommonModule, FormsModule, PopupComponent, ConfirmModalComponent],
  templateUrl: './account-registration.html'
})
export class AccountRegistrationComponent {
  showPopup = false;
  popupMessage = '';
  popupType: 'success' | 'error' | 'warning' = 'success';
  isDeleteModalOpen = false;
  itemToDeleteId: number | null = null;

  form = { accountName: '', accountCode: '', accountType: 'Asset', openingBalance: 0, description: '' };

  accounts = [
    { id: 1, accountName: 'Cash in Hand', accountCode: '1001', accountType: 'Asset', openingBalance: 50000, description: 'Physical cash' },
    { id: 2, accountName: 'Bank Account', accountCode: '1002', accountType: 'Asset', openingBalance: 250000, description: 'Main bank account' }
  ];
  nextId = 3;

  submit() {
    if (!this.form.accountName || !this.form.accountCode) {
      this.notify('Account name and code are required.', 'warning'); return;
    }
    this.accounts.push({ id: this.nextId++, ...this.form });
    this.notify('Account registered successfully!', 'success');
    this.reset();
  }

  reset() { this.form = { accountName: '', accountCode: '', accountType: 'Asset', openingBalance: 0, description: '' }; }

  promptDelete(id: number) { this.itemToDeleteId = id; this.isDeleteModalOpen = true; }
  cancelDelete() { this.isDeleteModalOpen = false; this.itemToDeleteId = null; }
  confirmDelete() {
    if (this.itemToDeleteId !== null) {
      this.accounts = this.accounts.filter(a => a.id !== this.itemToDeleteId);
      this.notify('Account deleted.', 'error');
    }
    this.isDeleteModalOpen = false; this.itemToDeleteId = null;
  }

  private notify(msg: string, type: 'success' | 'error' | 'warning') {
    this.popupMessage = msg; this.popupType = type; this.showPopup = true;
  }
}
