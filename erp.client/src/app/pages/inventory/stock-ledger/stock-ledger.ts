import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-stock-ledger',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './stock-ledger.html'
})
export class StockLedgerComponent implements OnInit {
  searchTerm = '';
  isLoading = true;

  ledger = [
    { id: 1, date: '2026-11-18', ref: 'INV-030', item: 'Cherat Cement 50kg', in: 100, out: 0,  balance: 100, note: 'Purchase' },
    { id: 2, date: '2026-11-17', ref: 'SAL-087', item: 'Cherat Cement 50kg', in: 0,   out: 25, balance: 75,  note: 'Sale' },
    { id: 3, date: '2026-11-15', ref: 'ADJ-012', item: 'Block 6"',           in: 50,  out: 0,  balance: 50,  note: 'Recount' },
    { id: 4, date: '2026-11-12', ref: 'REF-003', item: 'Cherat Cement 50kg', in: 5,   out: 0,  balance: 100, note: 'Customer return' },
    { id: 5, date: '2026-11-10', ref: 'ADJ-011', item: 'Block 6"',           in: 0,   out: 5,  balance: 0,   note: 'Damaged' }
  ];

  constructor(private cdr: ChangeDetectorRef) {}

  get filteredLedger() {
    if (!this.searchTerm) return this.ledger;
    const term = this.searchTerm.toLowerCase();
    return this.ledger.filter(l =>
      l.item.toLowerCase().includes(term) ||
      l.ref.toLowerCase().includes(term) ||
      l.note.toLowerCase().includes(term)
    );
  }

  get totalIn()     { return this.ledger.reduce((s, l) => s + l.in, 0); }
  get totalOut()    { return this.ledger.reduce((s, l) => s + l.out, 0); }
  get netMovement() { return this.totalIn - this.totalOut; }

  ngOnInit() {
    // Shorter + safe: manually trigger change detection
    setTimeout(() => {
      this.isLoading = false;
      this.cdr.detectChanges();
    }, 400);
  }
}
