import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PopupComponent } from '../../../shared/popup/popup.component';
import { ConfirmModalComponent } from '../../../shared/confirm-modal/confirm-modal.component';

@Component({
  selector: 'app-admin-registration',
  standalone: true,
  imports: [CommonModule, FormsModule, PopupComponent, ConfirmModalComponent],
  templateUrl: './admin-registration.html'
})
export class AdminRegistrationComponent implements OnInit {
  showPopup = false;
  popupMessage = '';
  popupType: 'success' | 'error' | 'warning' = 'success';
  isDeleteModalOpen = false;
  itemToDeleteId: number | null = null;

  isLoading = true;
  nameError = false;
  emailError = false;
  passwordError = false;

  form = { name: '', email: '', contactNo: '', role: 'Admin', address: '', password: '', confirmPassword: '' };

  admins = [
    { id: 1, name: 'Super Admin', email: 'admin@nexuserp.com', contactNo: '0300-0000000', role: 'Super Admin', address: 'Head Office' }
  ];
  nextId = 2;

  constructor(private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    setTimeout(() => { this.isLoading = false; this.cdr.detectChanges(); }, 400);
  }

  submit() {
    this.nameError = !this.form.name || !this.form.name.trim();
    this.emailError = !this.form.email || !this.form.email.trim();
    this.passwordError = !this.form.password || this.form.password !== this.form.confirmPassword;

    if (this.nameError || this.emailError) {
      this.notify('Please fill required fields.', 'warning'); return;
    }
    if (this.passwordError) {
      this.notify('Passwords do not match.', 'error'); return;
    }

    this.admins.push({
      id: this.nextId++,
      name: this.form.name,
      email: this.form.email,
      contactNo: this.form.contactNo,
      role: this.form.role,
      address: this.form.address
    });
    this.notify('Admin registered successfully!', 'success');
    this.reset();
  }

  reset() {
    this.form = { name: '', email: '', contactNo: '', role: 'Admin', address: '', password: '', confirmPassword: '' };
    this.nameError = false; this.emailError = false; this.passwordError = false;
  }

  promptDelete(id: number) { this.itemToDeleteId = id; this.isDeleteModalOpen = true; }
  cancelDelete() { this.isDeleteModalOpen = false; this.itemToDeleteId = null; }
  confirmDelete() {
    if (this.itemToDeleteId !== null) {
      this.admins = this.admins.filter(a => a.id !== this.itemToDeleteId);
      this.notify('Admin deleted.', 'error');
    }
    this.isDeleteModalOpen = false; this.itemToDeleteId = null;
  }

  private notify(msg: string, type: 'success' | 'error' | 'warning') {
    this.popupMessage = msg; this.popupType = type; this.showPopup = true;
  }
}
