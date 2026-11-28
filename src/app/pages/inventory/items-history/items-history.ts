import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-items-history',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './items-history.html'
})
export class ItemsHistoryComponent {
  selectedItem = '';
  searchTerm = '';

  items = ['Cherat Cement 50kg', 'Bestway Cement 50kg', 'Block 6"', 'Block 4"', 'TP PIPE PN 16 2...'];

  history = [
    { id: 1, date: '2026-11-18', item: 'Cherat Cement 50kg', type: 'Purchase', qty: 100, rate: 1540, amount: 154000, party: 'Asad' },
    { id: 2, date: '2026-11-17', item: 'Cherat Cement 50kg', type: 'Sale', qty: 25, rate: 1736, amount: 43400, party: 'Walk-in Customer' },
    { id: 3, date: '2026-11-12', item: 'Cherat Cement 50kg', type: 'Refund', qty: 5, rate: 1540, amount: 7700, party: 'Asad' },
    { id: 4, date: '2026-11-10', item: 'Block 6"', type: 'Purchase', qty: 50, rate: 400, amount: 20000, party: 'Scrap Dealer' },
    { id: 5, date: '2026-11-08', item: 'Block 6"', type: 'Adjustment', qty: -5, rate: 400, amount: -2000, party: 'System' }
  ];

  get filteredHistory() {
    let result = this.history;
    if (this.selectedItem) result = result.filter(h => h.item === this.selectedItem);
    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      result = result.filter(h =>
        h.item.toLowerCase().includes(term) ||
        h.party.toLowerCase().includes(term) ||
        h.type.toLowerCase().includes(term)
      );
    }
    return result;
  }
}
