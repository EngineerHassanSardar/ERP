import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Booking {
  historyId: number;
  customerId: number;
  customerName: string;
  totalAdvance: number;
  remainingAdvance: number;
  updatedOn: string;
}

@Component({
  selector: 'app-booking-history',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './booking-history.html',
  styleUrls: ['./booking-history.css']
})
export class BookingHistoryComponent implements OnInit {
  searchQuery = '';
  bookings: Booking[] = [];

  ngOnInit() {
    // Mock data matching your screenshot
    this.bookings = [
      { historyId: 1, customerId: 2, customerName: 'shahabuddin/shahrahman', totalAdvance: 517200, remainingAdvance: 517200, updatedOn: '10/28/2026 3:54 PM' },
      { historyId: 2, customerId: 13, customerName: 'ghani akbar/anwar', totalAdvance: 10745, remainingAdvance: 10745, updatedOn: '10/28/2026 4:13 PM' },
      { historyId: 3, customerId: 14, customerName: 'nisar ustaz', totalAdvance: 138330, remainingAdvance: 138330, updatedOn: '10/28/2026 4:14 PM' },
      { historyId: 4, customerId: 42, customerName: 'ahmad raza', totalAdvance: 1408852, remainingAdvance: 1408852, updatedOn: '10/28/2026 5:05 PM' },
      { historyId: 5, customerId: 83, customerName: 'kabeer', totalAdvance: 2444, remainingAdvance: 2444, updatedOn: '10/29/2026 8:17 AM' },
      { historyId: 6, customerId: 118, customerName: 'murad peer sab', totalAdvance: 420025, remainingAdvance: 420025, updatedOn: '10/30/2026 10:21 AM' },
      { historyId: 7, customerId: 128, customerName: 'fazul habeeb', totalAdvance: 23850, remainingAdvance: 23850, updatedOn: '10/29/2026 10:00 AM' },
      { historyId: 8, customerId: 143, customerName: 'umar khan mama', totalAdvance: 3570, remainingAdvance: 3570, updatedOn: '10/29/2026 10:28 AM' },
      { historyId: 9, customerId: 161, customerName: 'insan muhammad', totalAdvance: 3500, remainingAdvance: 3500, updatedOn: '10/29/2026 11:41 AM' },
      { historyId: 10, customerId: 165, customerName: 'khan daad', totalAdvance: 236325, remainingAdvance: 236325, updatedOn: '11/4/2026 5:59 PM' },
      { historyId: 11, customerId: 169, customerName: 'jibraan', totalAdvance: 10500, remainingAdvance: 10500, updatedOn: '10/29/2026 12:17 PM' },
      { historyId: 12, customerId: 183, customerName: 'bilal mora banda', totalAdvance: 255750, remainingAdvance: 255750, updatedOn: '10/29/2026 12:55 PM' },
      { historyId: 13, customerId: 187, customerName: 'muhammad zubair/khwaja', totalAdvance: 119250, remainingAdvance: 119250, updatedOn: '10/29/2026 1:02 PM' },
      { historyId: 14, customerId: 189, customerName: 'shah muhammad gan', totalAdvance: 0, remainingAdvance: 0, updatedOn: '11/3/2026 7:06 PM' },
      { historyId: 15, customerId: 190, customerName: 'zahid', totalAdvance: 174375, remainingAdvance: 174375, updatedOn: '10/29/2026 1:07 PM' },
      { historyId: 16, customerId: 197, customerName: 'tariq hussain', totalAdvance: 7925, remainingAdvance: 7925, updatedOn: '10/29/2026 1:13 PM' },
      { historyId: 17, customerId: 207, customerName: 'fawad khan/noor u raheem', totalAdvance: 116250, remainingAdvance: 116250, updatedOn: '10/29/2026 1:22 PM' },
    ];
  }

  get filteredBookings() {
    if (!this.searchQuery) return this.bookings;
    const q = this.searchQuery.toLowerCase();
    return this.bookings.filter(b => b.customerName.toLowerCase().includes(q));
  }

  get totalAdvance() { return this.filteredBookings.reduce((sum, b) => sum + b.totalAdvance, 0); }
  get totalRemaining() { return this.filteredBookings.reduce((sum, b) => sum + b.remainingAdvance, 0); }

  viewSaleDetails(b: Booking) {
    alert(`Opening Sale Details for: ${b.customerName}`);
  }
}
