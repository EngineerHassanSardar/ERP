import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface CustomerDetail {
  id: number;
  customerId: number;
  customerName: string;
  location: string;
  sale: number;
  received: number;
  paid: number;
  discount: number;
  remainingBalance: number;
  remarks: string;
  date: string;
  saleId: number;
}

@Component({
  selector: 'app-customer-details',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './customer-details.html',
  styleUrls: ['./customer-details.css']
})
export class CustomerDetailsComponent implements OnInit {
  searchQuery = '';
  details: CustomerDetail[] = [];

  ngOnInit() {
    // Mock data matching your screenshot #6
    this.details = [
      { id: 1, customerId: 1, customerName: 'zubair steel', location: '', sale: 0, received: 0, paid: 0, discount: 0, remainingBalance: 1305000, remarks: '', date: '10/28/2026', saleId: 0 },
      { id: 4, customerId: 3, customerName: 'umar dentar', location: '', sale: 0, received: 0, paid: 0, discount: 0, remainingBalance: 17800, remarks: '', date: '10/28/2026', saleId: 0 },
      { id: 5, customerId: 4, customerName: 'sikandar hotel', location: '', sale: 0, received: 0, paid: 0, discount: 0, remainingBalance: 166990, remarks: '', date: '10/28/2026', saleId: 0 },
      { id: 830, customerId: 4, customerName: 'sikandar hotel', location: '', sale: 50000, received: 0, paid: 0, discount: 0, remainingBalance: 157370, remarks: '', date: '11/9/2026', saleId: 0 },
      { id: 21014, customerId: 4, customerName: 'sikandar hotel', location: '', sale: 100000, received: 0, paid: 0, discount: 0, remainingBalance: 156990, remarks: '', date: '11/19/2026', saleId: 0 },
      { id: 450, customerId: 4, customerName: 'sikandar hotel', location: '', sale: 0, received: 130000, paid: 0, discount: 0, remainingBalance: 184770, remarks: '', date: '11/1/2026', saleId: 42 },
      { id: 451, customerId: 4, customerName: 'sikandar hotel', location: '', sale: 226000, received: 0, paid: 0, discount: 0, remainingBalance: 207370, remarks: '', date: '11/1/2026', saleId: 43 },
      { id: 848, customerId: 4, customerName: 'sikandar hotel', location: '', sale: 0, received: 8080, paid: 0, discount: 0, remainingBalance: 165450, remarks: '', date: '11/1/2026', saleId: 265 },
      { id: 21019, customerId: 4, customerName: 'sikandar hotel', location: '', sale: 100800, received: 0, paid: 0, discount: 0, remainingBalance: 167070, remarks: '', date: '11/19/2026', saleId: 20381 },
      { id: 5, customerId: 5, customerName: 'bacha rahma...', location: '', sale: 0, received: 0, paid: 0, discount: 0, remainingBalance: 6000, remarks: '', date: '10/28/2026', saleId: 0 },
      { id: 7, customerId: 6, customerName: 'naeem sweet', location: '', sale: 0, received: 0, paid: 0, discount: 0, remainingBalance: 136800, remarks: '', date: '10/28/2026', saleId: 0 },
    ];
  }

  get filteredDetails() {
    if (!this.searchQuery) return this.details;
    const q = this.searchQuery.toLowerCase();
    return this.details.filter(d => d.customerName.toLowerCase().includes(q));
  }
}
