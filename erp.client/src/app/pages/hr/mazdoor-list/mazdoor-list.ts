import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Mazdoor {
  id: number;
  name: string;
  remainingBalance: number;
  totalLoading: number;
  paymentReceived: number;
  paidAmount: number;
}

@Component({
  selector: 'app-mazdoor-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './mazdoor-list.html',
  styleUrls: ['./mazdoor-list.css']
})
export class MazdoorListComponent {
  searchQuery = '';

  mazdoors: Mazdoor[] = [
    { id: 1, name: 'shar bahadar', remainingBalance: -17108.52, totalLoading: -17108.52, paymentReceived: 0, paidAmount: 1000 },
    { id: 2, name: 'nangyal', remainingBalance: 0, totalLoading: 0, paymentReceived: 0, paidAmount: 0 },
    { id: 3, name: 'easa', remainingBalance: 0, totalLoading: 0, paymentReceived: 0, paidAmount: 0 },
    { id: 4, name: 'umar', remainingBalance: 0, totalLoading: 0, paymentReceived: 0, paidAmount: 0 },
    { id: 5, name: 'naz block k', remainingBalance: -13210.56, totalLoading: -13210.56, paymentReceived: 0, paidAmount: 0 },
    { id: 6, name: '....', remainingBalance: -14089.78, totalLoading: -14089.78, paymentReceived: 0, paidAmount: 0 },
  ];

  get filteredMazdoors() {
    if (!this.searchQuery) return this.mazdoors;
    const q = this.searchQuery.toLowerCase();
    return this.mazdoors.filter(m => m.name.toLowerCase().includes(q));
  }

  get totalBalance() { return this.filteredMazdoors.reduce((sum, m) => sum + m.remainingBalance, 0); }
  get totalLoading() { return this.filteredMazdoors.reduce((sum, m) => sum + m.totalLoading, 0); }
}
