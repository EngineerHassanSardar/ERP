import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Driver {
  id: number;
  name: string;
  remainingBalance: number;
  totalActualKaraya: number;
  paymentReceived: number;
  paidAmount: number;
  discounts: number;
}

@Component({
  selector: 'app-driver-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './driver-list.html',
  styleUrls: ['./driver-list.css']
})
export class DriverListComponent implements OnInit {
  searchQuery = '';
  drivers: Driver[] = [];

  ngOnInit() {
    // Mock data matching KPOS screenshot #9
    this.drivers = [
      { id: 1, name: 'Umar', remainingBalance: -51700.00, totalActualKaraya: -51700.00, paymentReceived: 221311, paidAmount: 5000, discounts: 0 },
      { id: 3, name: 'nangyal', remainingBalance: 42200.00, totalActualKaraya: 42200.00, paymentReceived: 499046, paidAmount: 0, discounts: 0 },
      { id: 4, name: 'Eisa', remainingBalance: -50700.00, totalActualKaraya: -50700.00, paymentReceived: 9721, paidAmount: 0, discounts: 0 },
      { id: 5, name: 'javid dumper', remainingBalance: -13000.00, totalActualKaraya: -13000.00, paymentReceived: 0, paidAmount: 1718704, discounts: 0 },
      { id: 6, name: 'khan loader', remainingBalance: 0.00, totalActualKaraya: 0.00, paymentReceived: 0, paidAmount: 0, discounts: 0 },
      { id: 7, name: 'shaukat', remainingBalance: -20300.00, totalActualKaraya: -20300.00, paymentReceived: 0, paidAmount: 38000, discounts: 0 },
      { id: 8, name: 'javaid dumper', remainingBalance: -26650.00, totalActualKaraya: -26650.00, paymentReceived: 0, paidAmount: 0, discounts: 0 },
      { id: 10, name: 'loader F', remainingBalance: 0.00, totalActualKaraya: 0.00, paymentReceived: 0, paidAmount: 0, discounts: 0 },
      { id: 11, name: '....', remainingBalance: -2300.00, totalActualKaraya: -2300.00, paymentReceived: 0, paidAmount: 0, discounts: 0 },
      { id: 12, name: '@', remainingBalance: 0.00, totalActualKaraya: 0.00, paymentReceived: 0, paidAmount: 0, discounts: 0 },
    ];
  }

  get filteredDrivers() {
    if (!this.searchQuery) return this.drivers;
    const q = this.searchQuery.toLowerCase();
    return this.drivers.filter(d => d.name.toLowerCase().includes(q));
  }

  get totalBalance() { return this.filteredDrivers.reduce((sum, d) => sum + d.remainingBalance, 0); }
  get totalKaraya() { return this.filteredDrivers.reduce((sum, d) => sum + d.totalActualKaraya, 0); }
  get totalPayment() { return this.filteredDrivers.reduce((sum, d) => sum + d.paymentReceived, 0); }
  get totalPaid() { return this.filteredDrivers.reduce((sum, d) => sum + d.paidAmount, 0); }
  get totalDiscount() { return this.filteredDrivers.reduce((sum, d) => sum + d.discounts, 0); }

  makePayment(driver: Driver) {
    alert(`Opening Payment for: ${driver.name}\nBalance: Rs ${driver.remainingBalance}`);
  }
}
