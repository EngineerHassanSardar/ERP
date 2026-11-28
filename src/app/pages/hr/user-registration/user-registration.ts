import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PopupComponent } from '../../../shared/popup/popup.component';
import { ConfirmModalComponent } from '../../../shared/confirm-modal/confirm-modal.component';

@Component({
  selector: 'app-user-registration',
  standalone: true,
  imports: [CommonModule, FormsModule, PopupComponent, ConfirmModalComponent],
  templateUrl: './user-registration.html'
})
export class UserRegistrationComponent {
  showPopup = false;
  popupMessage = '';
  popupType: 'success' | 'error' | 'warning' = 'success';

  isDeleteModalOpen = false;
  itemToDeleteId: number | null = null;

  // Form state
  form = { name: '', email: '', contactNo: '', address: '', dateOfJoining: '2026-11-04', password: '', confirmPassword: '' };

  // Saved users
  users = [
    { id: 1, name: 'Ali Khan', email: 'ali@example.com', contactNo: '0300-1111111', address: 'Lahore', dateOfJoining: '2026-01-15' }
  ];

  nextId = 2;

  submit() {
    if (!this.form.name || !this.form.email || !this.form.password) {
      this.notify('Please fill required fields.', 'warning'); return;
    }
    if (this.form.password !== this.form.confirmPassword) {
      this.notify('Passwords do not match.', 'error'); return;
    }
    this.users.push({
      id: this.nextId++,
      name: this.form.name,
      email: this.form.email,
      contactNo: this.form.contactNo,
      address: this.form.address,
      dateOfJoining: this.form.dateOfJoining
    });
    this.notify('User registered successfully!', 'success');
    this.reset();
  }

  reset() {
    this.form = { name: '', email: '', contactNo: '', address: '', dateOfJoining: '2026-11-04', password: '', confirmPassword: '' };
  }

  promptDelete(id: number) { this.itemToDeleteId = id; this.isDeleteModalOpen = true; }
  cancelDelete() { this.isDeleteModalOpen = false; this.itemToDeleteId = null; }
  confirmDelete() {
    if (this.itemToDeleteId !== null) {
      this.users = this.users.filter(u => u.id !== this.itemToDeleteId);
      this.notify('User deleted.', 'error');
    }
    this.isDeleteModalOpen = false; this.itemToDeleteId = null;
  }

  private notify(msg: string, type: 'success' | 'error' | 'warning') {
    this.popupMessage = msg; this.popupType = type; this.showPopup = true;
  }
}
