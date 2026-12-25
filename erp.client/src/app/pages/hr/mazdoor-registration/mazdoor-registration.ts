import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PopupComponent } from '../../../shared/popup/popup.component';
import { ConfirmModalComponent } from '../../../shared/confirm-modal/confirm-modal.component';

@Component({
  selector: 'app-mazdoor-registration',
  standalone: true,
  imports: [CommonModule, FormsModule, PopupComponent, ConfirmModalComponent],
  templateUrl: './mazdoor-registration.html'
})
export class MazdoorRegistrationComponent implements OnInit {
  showPopup = false;
  popupMessage = '';
  popupType: 'success' | 'error' | 'warning' = 'success';
  isDeleteModalOpen = false;
  itemToDeleteId: number | null = null;

  isLoading = true;
  nameError = false;

  form = { name: '', email: '', contactNo: '', address: '', totalBalance: 0, remarks: '' };
  mazdoors = [
    { id: 1, name: 'Rashid Ali', email: '', contactNo: '0333-3333333', address: 'Lahore', totalBalance: 2000, remarks: 'Daily wage worker' }
  ];
  nextId = 2;

  constructor(private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    setTimeout(() => { this.isLoading = false; this.cdr.detectChanges(); }, 400);
  }

  submit() {
    this.nameError = !this.form.name || !this.form.name.trim();
    if (this.nameError) { this.notify('Mazdoor name is required.', 'warning'); return; }
    this.mazdoors.push({ id: this.nextId++, ...this.form });
    this.notify('Mazdoor registered successfully!', 'success');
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
      this.mazdoors = this.mazdoors.filter(m => m.id !== this.itemToDeleteId);
      this.notify('Mazdoor deleted.', 'error');
    }
    this.isDeleteModalOpen = false; this.itemToDeleteId = null;
  }

  private notify(msg: string, type: 'success' | 'error' | 'warning') {
    this.popupMessage = msg; this.popupType = type; this.showPopup = true;
  }
}
