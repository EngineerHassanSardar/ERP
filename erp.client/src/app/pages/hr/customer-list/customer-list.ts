import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

interface Customer {
  id: number;
  name: string;
  location: string;
  mobile: string;
  remainingBalance: number;
  lastUpdated: string;
}

@Component({
  selector: 'app-customer-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './customer-list.html',
  styleUrls: ['./customer-list.css']
})
export class CustomerListComponent implements OnInit {
  searchQuery = '';
  customers: Customer[] = [];

  constructor(private router: Router) {}

  ngOnInit() {
    // Mock data matching your screenshot
    this.customers = [
      { id: 1, name: 'zubair steel', location: 'lahore', mobile: '0300-1234567', remainingBalance: 1305000, lastUpdated: '10/28/2026' },
      { id: 3, name: 'umar dentar', location: 'jhang', mobile: '0301-7654321', remainingBalance: 17800, lastUpdated: '10/28/2026' },
      { id: 4, name: 'sikandar hotel', location: 'multan', mobile: '0333-1122334', remainingBalance: 166990, lastUpdated: '11/19/2026' },
      { id: 5, name: 'bacha rahma...', location: 'jalhore', mobile: '0345-9988776', remainingBalance: 6000, lastUpdated: '10/28/2026' },
      { id: 6, name: 'naeem sweet', location: 'faisalabad', mobile: '0321-5556667', remainingBalance: 339575, lastUpdated: '11/17/2026' },
    ];
  }

  get filteredCustomers() {
    if (!this.searchQuery) return this.customers;
    const q = this.searchQuery.toLowerCase();
    return this.customers.filter(c => c.name.toLowerCase().includes(q) || c.location.toLowerCase().includes(q));
  }

  get totalBalance() {
    return this.filteredCustomers.reduce((sum, c) => sum + c.remainingBalance, 0);
  }

  viewDetails(customer: Customer) {
    // Navigate to details page (you can create this next)
    alert(`Opening Ledger for ${customer.name}...\n\nRemaining Balance: Rs ${customer.remainingBalance}`);
  }
}
